import { NextResponse } from "next/server";
import { attractions } from "@features/trip";
import { services, serviceIds, type ServiceId } from "@features/trip";
import {
  bank,
  bankRequest,
  bankSessionKey,
  paymentOrigin,
  terminal,
  sign,
} from "@lib/banktest";

export async function POST(request: Request) {
  const origin = paymentOrigin(request);
  const failed = () =>
    NextResponse.redirect(new URL("/payment/receipt", origin), 303);
  if (request.headers.get("origin") !== origin || !terminal) return failed();
  try {
    const form = await request.formData();
    const id = String(form.get("ride"));
    const cars = Number(form.get("cars"));
    const service = String(form.get("service")) as ServiceId;
    if (
      !/^[\da-f-]{36}$/i.test(id) ||
      !Number.isInteger(cars) ||
      cars < 1 ||
      cars > 99999 ||
      !serviceIds.includes(service)
    )
      return failed();
    const destination = attractions.find(
      (p) => p.id === form.get("destination"),
    );
    const amount =
      10 * (destination ? destination.fare * cars : services[service].fare);
    const order = crypto.randomUUID();
    const state = [id, order, amount, Date.now()].join(".");
    const callback = new URL("/api/payment/callback", origin);
    callback.searchParams.set("state", state);
    callback.searchParams.set("sig", sign(state));
    const result = await bankRequest("/OnlinePG/OnlinePG", {
      Action: "token",
      TerminalId: terminal,
      Amount: amount,
      ResNum: order,
      RedirectUrl: callback.href,
      TxnRandomSessionKey: bankSessionKey(state),
    });
    if (Number(result.status) !== 1 || !result.token) return failed();
    const gateway = new URL(bank + "/OnlinePG/SendToken");
    gateway.searchParams.set("token", result.token);
    return NextResponse.redirect(gateway, 303);
  } catch {
    return failed();
  }
}
