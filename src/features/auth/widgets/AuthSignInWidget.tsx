"use client";
import { PageTransition } from "@common/PageTransition";
import { addTransitionType, startTransition, useState } from "react";
import { useTranslations } from "next-intl";
import { AuthSignInForm } from "../forms/AuthSignInForm";
import { AuthSignInOtpForm } from "../forms/AuthSignInOtpForm";
import { RESEND_SECONDS } from "../components/ResendCode";
export function AuthSignInWidget() {
  const t = useTranslations("auth");
  const [phone, setPhone] = useState("");
  const [issuedAt, setIssuedAt] = useState<number | null>(null);
  const [verified, setVerified] = useState(false);
  const [status, setStatus] = useState("");
  const deadline = (issuedAt ?? 0) + RESEND_SECONDS * 1000;
  function requestCode(number: string) {
    if (process.env.NODE_ENV !== "development") return t("service.unavailable");
    const issued = Date.now();
    startTransition(function showOtp() {
      setPhone(number);
      setIssuedAt(issued);
    });
  }
  function editPhone() {
    startTransition(function showPhone() {
      addTransitionType("nav-back");
      setIssuedAt(null);
      setVerified(false);
      setStatus("");
    });
  }
  function resendCode() {
    const now = Date.now();
    if (!issuedAt || verified || now < deadline) return;
    setIssuedAt(now);
    setStatus(t("otp.resent"));
  }
  function verifyCode(code: string) {
    if (!issuedAt || process.env.NODE_ENV !== "development")
      return t("service.unavailable");
    if (Date.now() >= issuedAt + 5 * 60 * 1000) return t("otp.expired");
    if (code !== "123456") return t("otp.invalid");
    setVerified(true);
    setStatus(t("otp.verified"));
  }
  const step = issuedAt === null ? "phone" : "otp";
  return (
    <div className="flex w-full flex-1 flex-col px-theme-lg pt-theme-lg pb-[calc(var(--spacing-theme-lg)+var(--spacing-theme-safe-bottom))]">
      <PageTransition
        effect="slide"
        pageKey={step}
        className="flex flex-1 flex-col"
      >
        {issuedAt === null ? (
          <AuthSignInForm phone={phone} onRequest={requestCode} />
        ) : (
          <AuthSignInOtpForm
            key={issuedAt}
            phone={phone}
            deadline={deadline}
            verified={verified}
            onVerify={verifyCode}
            onEdit={editPhone}
            onResend={resendCode}
          />
        )}
      </PageTransition>
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}
