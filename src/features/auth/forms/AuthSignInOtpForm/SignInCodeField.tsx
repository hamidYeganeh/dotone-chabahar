import { Field, FieldLabel } from "@kit/Field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@kit/InputOTP";
import { useLocale, useTranslations } from "next-intl";
import { useController } from "react-hook-form";
import type { Control } from "react-hook-form";
import { SignInFieldError } from "../../components/SignInFieldError";
import {
  localizeDigits,
  normalizeDigits,
} from "../AuthSignInForm/AuthSignInForm.format";
import type { CodeValues } from "./AuthSignInOtpForm.types";

const codeLength = 6;

type SignInCodeFieldProps = {
  control: Control<CodeValues>;
  verified: boolean;
  onComplete: () => void;
};

export function SignInCodeField({
  control,
  verified,
  onComplete,
}: SignInCodeFieldProps) {
  const t = useTranslations("auth");
  const locale = useLocale();

  const { field, fieldState } = useController({ name: "code", control });
  function transformPaste(value: string) {
    return localizeDigits(normalizeDigits(value), locale);
  }
  function changeCode(value: string) {
    field.onChange(normalizeDigits(value));
  }
  const labelText = t("otp.label");
  const displayCode = localizeDigits(field.value, locale);
  const slots = Array.from({ length: codeLength }, function (_, index) {
    return <InputOTPSlot key={index} index={index} className="flex-1" />;
  });
  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="sign-in-code">{labelText}</FieldLabel>
      <InputOTP
        {...field}
        value={displayCode}
        id="sign-in-code"
        dir="ltr"
        maxLength={codeLength}
        inputMode="numeric"
        onComplete={onComplete}
        pattern="[0-9۰-۹٠-٩]*"
        pasteTransformer={transformPaste}
        onChange={changeCode}
        aria-invalid={fieldState.invalid}
        aria-describedby={fieldState.invalid ? "sign-in-code-error" : undefined}
        color={
          verified
            ? "success"
            : field.value.length === codeLength
              ? "primary"
              : "default"
        }
        readOnly={verified}
      >
        <InputOTPGroup dir="ltr" className="w-full">
          {slots}
        </InputOTPGroup>
      </InputOTP>
      <SignInFieldError
        id="sign-in-code-error"
        error={fieldState.error?.message}
      />
    </Field>
  );
}
