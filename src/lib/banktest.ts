import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export const bank = "https://sandbox.banktest.ir/saman/sep.shaparak.ir";
export const terminal = process.env.BANKTEST_TERMINAL_ID;
export function sign(value: string) {
  const secret = process.env.BANKTEST_SIGNING_SECRET;
  if (!secret) throw new Error("Missing BankTest signing secret");
  return createHmac("sha256", secret).update(value).digest("base64url");
}
export function authentic(value: string, signature: string) {
  const expected = Buffer.from(sign(value));
  const supplied = Buffer.from(signature);
  return (
    expected.length === supplied.length && timingSafeEqual(expected, supplied)
  );
}
export async function bankRequest(path: string, body: object) {
  const response = await fetch(bank + path, {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("BankTest unavailable");
  return response.json();
}

export function paymentOrigin(request: Request) {
  if (process.env.BANKTEST_APP_ORIGIN)
    return new URL(process.env.BANKTEST_APP_ORIGIN).origin;
  // Next can expose its internal listener in request.url behind a reverse proxy.
  const url = new URL(request.url);
  const host = request.headers.get("host");
  if (host) url.host = host;
  if (request.headers.get("x-forwarded-proto") === "https")
    url.protocol = "https:";
  return url.origin;
}

export function bankSessionKey(state: string) {
  return sign("verify." + state).slice(0, 32);
}
