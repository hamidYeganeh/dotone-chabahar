"use client";

import { Button } from "@kit/Button";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { localizeDigits } from "../forms/AuthSignInForm/AuthSignInForm.format";

type ResendCodeProps = {
  deadline: number;
  disabled: boolean;
  onResend: () => void;
};

export function ResendCode({ deadline, disabled, onResend }: ResendCodeProps) {
  const t = useTranslations("auth");
  const locale = useLocale();
  const [seconds, setSeconds] = useState(0);

  useEffect(
    function () {
      const tick = function tick() {
        const remaining = Math.max(
          0,
          Math.ceil((deadline - Date.now()) / 1000),
        );
        setSeconds(remaining);
        if (remaining === 0) window.clearInterval(interval);
      };
      const interval = window.setInterval(tick, 250);
      tick();
      return function () {
        return window.clearInterval(interval);
      };
    },
    [deadline],
  );

  const ariaLabelValue = t("otp.countdown");
  const contentText = localizeDigits(
    [Math.floor(seconds / 60), seconds % 60]
      .map((part) => String(part).padStart(2, "0"))
      .join(":"),
    locale,
  );
  const resendText = t("otp.resend");
  return (
    <div className="flex min-h-8 justify-center">
      {seconds > 0 ? (
        <span
          role="timer"
          aria-label={ariaLabelValue}
          className="self-center typography-body-sm/Medium tabular-nums"
          dir="ltr"
        >
          {contentText}
        </span>
      ) : (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled}
          className="underline underline-offset-4"
          onClick={onResend}
        >
          {resendText}
        </Button>
      )}
    </div>
  );
}
