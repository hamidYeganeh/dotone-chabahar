"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldGroup } from "@kit/Field";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { phoneSchema } from "./AuthSignInForm.schema";
import type { PhoneValues, AuthSignInFormProps } from "./AuthSignInForm.types";
import { SignInFormFooter } from "../../components/SignInFormFooter";
import { SignInFormIntro } from "../../components/SignInFormIntro";
import { SignInPhoneField } from "./SignInPhoneField";

export function AuthSignInForm({ phone, onRequest }: AuthSignInFormProps) {
  const t = useTranslations("auth");
  const {
    control,
    handleSubmit,
    setFocus,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PhoneValues>({
    defaultValues: { phone },
    resolver: zodResolver(phoneSchema(t("phone.invalid"))),
  });
  useEffect(
    function focusEditedNumber() {
      if (phone) setFocus("phone");
    },
    [phone, setFocus],
  );
  async function submitPhone(values: PhoneValues) {
    const error = await onRequest(values.phone);
    if (error) setError("root", { message: error });
  }
  const onSubmit = handleSubmit(submitPhone);
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-1 flex-col gap-theme-lg"
    >
      <SignInFormIntro />
      <FieldGroup>
        <SignInPhoneField control={control} />
      </FieldGroup>
      {errors.root?.message && (
        <p role="alert" className="text-destructive">
          {errors.root.message}
        </p>
      )}
      <SignInFormFooter
        pending={isSubmitting}
        isCodeStep={false}
        verified={false}
      />
    </form>
  );
}
