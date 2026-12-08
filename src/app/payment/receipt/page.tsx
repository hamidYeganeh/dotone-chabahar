import { authentic } from "@lib/banktest";
import { PaymentReceipt } from "@features/trip";
export default async function Page({
  searchParams,
}: PageProps<"/payment/receipt">) {
  const { data, sig } = await searchParams;
  const receipt =
    typeof data === "string" &&
    typeof sig === "string" &&
    authentic("receipt." + data, sig)
      ? JSON.parse(data)
      : null;
  return <PaymentReceipt receipt={receipt} />;
}
