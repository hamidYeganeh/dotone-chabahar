import { NextResponse } from "next/server";
import {
  authentic,
  paymentOrigin,
  bankRequest,
  bankSessionKey,
  sign,
  terminal,
} from "@lib/banktest";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const receipt = new URL("/payment/receipt", paymentOrigin(request));
  try {
    const state = url.searchParams.get("state") ?? "";
    const [ride, order, amount, started] = state.split(".");
    const form = await request.formData();
    const ref = form.get("RefNum");
    if (
      terminal &&
      authentic(state, url.searchParams.get("sig") ?? "") &&
      Date.now() - Number(started) < 3600000 &&
      ref &&
      form.get("ResNum") === order &&
      form.get("State") === "OK"
    ) {
      const result = await bankRequest(
        "/verifyTxnRandomSessionkey/ipg/VerifyTransaction",
        {
          RefNum: ref,
          TerminalNumber: Number(terminal),
          TxnRandomSessionKey: bankSessionKey(state),
        },
      );
      const detail = result.TransactionDetail;
      if (
        result.Success === true &&
        result.ResultCode === 0 &&
        detail?.RefNum === ref &&
        Number(detail.TerminalNumber) === Number(terminal) &&
        Number(detail.OrginalAmount) === Number(amount)
      ) {
        const data = JSON.stringify({
          ride,
          amount: Number(amount) / 10,
          trace: String(detail.StraceNo),
          reference: String(detail.RRN),
          time: Date.now(),
        });
        receipt.searchParams.set("data", data);
        receipt.searchParams.set("sig", sign("receipt." + data));
      }
    }
  } catch {
    /* The receipt page offers a return path for failed attempts. */
  }
  return NextResponse.redirect(receipt, 303);
}
