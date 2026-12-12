"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Check, CircleAlert } from "lucide-react";
import { Fade } from "@animate-ui/react/primitives/effects/fade";
import { TripButton } from "./TripButton";

export function PaymentReceipt({
  receipt,
}: {
  receipt: {
    ride: string;
    amount: number;
    time: number;
    reference: string;
    trace: string;
  } | null;
}) {
  const router = useRouter();
  useEffect(() => {
    if (receipt)
      localStorage.setItem("trip-paid:" + receipt.ride, receipt.reference);
  }, [receipt]);
  const date =
    receipt &&
    new Date(receipt.time).toLocaleString("fa-IR", { timeZone: "Asia/Tehran" });
  return (
    <main
      dir="rtl"
      className="mx-auto flex min-h-dvh max-w-md flex-col gap-6 bg-card p-5 text-center"
    >
      <Fade className="mt-10 space-y-4">
        {receipt ? (
          <Check className="mx-auto size-16 rounded-xl bg-emerald-50 p-4 text-emerald-600" />
        ) : (
          <CircleAlert className="mx-auto size-12" />
        )}
        <h1 className="font-bold">
          {receipt ? "پرداخت با موفقیت انجام شد." : "پرداخت تأیید نشد"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {receipt
            ? "کد پیگیری: " + receipt.reference
            : "به سفر برگردید و دوباره تلاش کنید."}
        </p>
      </Fade>
      <Image
        src="/home/trip-sedan.webp"
        width={220}
        height={72}
        alt=""
        className="mx-auto mt-5 w-44"
      />
      {receipt && (
        <>
          <p>{date}</p>
          <dl className="divide-y rounded-xl border bg-muted/30 px-4 text-sm">
            {[
              ["مبلغ کل", receipt.amount.toLocaleString("fa-IR") + " تومان"],
              ["شماره تراکنش", receipt.trace],
              ["روش پرداخت", "درگاه پرداخت"],
              ["زمان پرداخت", date],
              ["کد پیگیری", receipt.reference],
              ["توضیحات", "پرداخت با موفقیت انجام شد."],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3 py-4">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <TripButton
        className="mt-auto"
        onClick={() => {
          router.replace("/trip?paymentReturn=1", {
            transitionTypes: ["nav-back"],
          });
        }}
      >
        بازگشت به سفر
      </TripButton>
    </main>
  );
}
