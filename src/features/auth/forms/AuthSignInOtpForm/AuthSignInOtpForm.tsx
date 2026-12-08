"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldGroup } from "@kit/Field";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { codeSchema } from "./AuthSignInOtpForm.schema";
import type {
  CodeValues,
  AuthSignInOtpFormProps,
} from "./AuthSignInOtpForm.types";
import { SignInFormFooter } from "../../components/SignInFormFooter";
import { SignInFormIntro } from "../../components/SignInFormIntro";
import { SignInCodeField } from "./SignInCodeField";
import { ResendCode } from "../../components/ResendCode";

export function AuthSignInOtpForm({
  phone,
  deadline,
  verified,
  onVerify,
  onEdit,
  onResend,
}: AuthSignInOtpFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const t = useTranslations("auth");
  const {
    control,
    handleSubmit,
    setFocus,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CodeValues>({
    defaultValues: { code: "" },
    resolver: zodResolver(codeSchema(t("otp.incomplete"))),
  });
  useEffect(
    function focusCode() {
      setFocus("code");
    },
    [setFocus],
  );
  async function submitCode(values: CodeValues) {
    const error = await onVerify(values.code);
    if (error) setError("code", { message: error });
  }
  const onSubmit = handleSubmit(submitCode);
  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="flex flex-1 flex-col gap-theme-lg"
    >
      <SignInFormIntro
        phone={phone}
        onEditPhone={verified ? undefined : onEdit}
      />
      <div className="flex flex-col gap-theme-sm">
        <FieldGroup>
          <SignInCodeField
            control={control}
            verified={verified}
            onComplete={() => {
              if (!verified && !isSubmitting) formRef.current?.requestSubmit();
            }}
          />
        </FieldGroup>
        <ResendCode
          deadline={deadline}
          disabled={verified}
          onResend={onResend}
        />
      </div>
      {errors.root?.message && (
        <p role="alert" className="text-destructive">
          {errors.root.message}
        </p>
      )}
      <SignInFormFooter pending={isSubmitting} isCodeStep verified={verified} />
    </form>
  );
}
