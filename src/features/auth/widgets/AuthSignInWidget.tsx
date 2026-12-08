"use client";
import { demoOtp, startMockSession } from "@lib/mock-session";
import { StepTransition } from "@common/StepTransition";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { AuthSignInForm } from "../forms/AuthSignInForm";
import { AuthSignInOtpForm } from "../forms/AuthSignInOtpForm";
export function AuthSignInWidget() {
  const t = useTranslations("auth");
  const [phone, setPhone] = useState("");
  const [deadline, setDeadline] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  const [verified, setVerified] = useState(false);
  async function requestCode(number: string) {
    setPhone(number);
    setDeadline(Date.now() + 60000);
    return undefined;
  }
  function editPhone() {
    if (verified) return;
    setDeadline(null);
    setStatus("");
  }
  async function resendCode() {
    if (!deadline || Date.now() < deadline) return;
    const message = await requestCode(phone);
    setStatus(message ?? t("otp.resent"));
  }
  async function verifyCode(code: string) {
    try {
      if (code !== demoOtp) return t("otp.invalid");
      startMockSession(phone);
      setVerified(true);
    } catch {
      return t("service.unavailable");
    }
  }
  const step = deadline === null ? "phone" : "otp";
  return (
    <div className="flex w-full flex-1 flex-col px-theme-lg pt-theme-lg pb-[calc(var(--spacing-theme-lg)+var(--spacing-theme-safe-bottom))]">
      <StepTransition step={step} direction={step === "otp" ? 1 : -1}>
        {deadline === null ? (
          <AuthSignInForm phone={phone} onRequest={requestCode} />
        ) : (
          <AuthSignInOtpForm
            key={deadline}
            phone={phone}
            deadline={deadline}
            verified={verified}
            onVerify={verifyCode}
            onEdit={editPhone}
            onResend={resendCode}
          />
        )}
      </StepTransition>
      <p role="status" className="typography-body-xs text-muted-foreground">
        {status}
      </p>
    </div>
  );
}
