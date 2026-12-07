"use client";
import { demoOtp, verifyMockPhone } from "@lib/mock-session";
import { useRouter } from "next/navigation";
import { PageTransition } from "@common/PageTransition";
import { addTransitionType, startTransition, useState } from "react";
import { useTranslations } from "next-intl";
import { AuthSignInForm } from "../forms/AuthSignInForm";
import { AuthSignInOtpForm } from "../forms/AuthSignInOtpForm";
export function AuthSignInWidget({ onNewRider }: { onNewRider: () => void }) {
  const router = useRouter();
  const t = useTranslations("auth");
  const [phone, setPhone] = useState("");
  const [deadline, setDeadline] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  async function requestCode(number: string) {
    startTransition(() => {
      setPhone(number);
      setDeadline(Date.now() + 60000);
    });
    return undefined;
  }
  function editPhone() {
    startTransition(() => {
      addTransitionType("nav-back");
      setDeadline(null);
      setStatus("");
    });
  }
  async function resendCode() {
    if (!deadline || Date.now() < deadline) return;
    const message = await requestCode(phone);
    setStatus(message ?? t("otp.resent"));
  }
  async function verifyCode(code: string) {
    try {
      if (code !== demoOtp) return t("otp.invalid");
      if (verifyMockPhone(phone))
        router.replace("/", { transitionTypes: ["slide"] });
      else startTransition(onNewRider);
    } catch {
      return t("service.unavailable");
    }
  }
  const step = deadline === null ? "phone" : "otp";
  return (
    <div className="flex w-full flex-1 flex-col px-theme-lg pt-theme-lg pb-[calc(var(--spacing-theme-lg)+var(--spacing-theme-safe-bottom))]">
      <PageTransition
        effect="slide"
        pageKey={step}
        className="flex flex-1 flex-col"
      >
        {deadline === null ? (
          <AuthSignInForm phone={phone} onRequest={requestCode} />
        ) : (
          <AuthSignInOtpForm
            key={deadline}
            phone={phone}
            deadline={deadline}
            verified={false}
            onVerify={verifyCode}
            onEdit={editPhone}
            onResend={resendCode}
          />
        )}
      </PageTransition>
      <p role="status" className="typography-body-xs text-muted-foreground">
        {status}
      </p>
    </div>
  );
}
