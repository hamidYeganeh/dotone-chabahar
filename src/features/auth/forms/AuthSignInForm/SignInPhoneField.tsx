import { Field, FieldLabel } from "@kit/Field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@kit/InputGroup";
import { Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useController } from "react-hook-form";
import type { ChangeEvent } from "react";
import type { Control } from "react-hook-form";
import { SignInFieldError } from "../../components/SignInFieldError";
import {
  formatPhone,
  formatPhoneEdit,
  localizeDigits,
} from "./AuthSignInForm.format";
import type { PhoneValues } from "./AuthSignInForm.types";

export function SignInPhoneField({
  control,
}: {
  control: Control<PhoneValues>;
}) {
  const t = useTranslations("auth");
  const locale = useLocale();

  const { field, fieldState, formState } = useController({
    name: "phone",
    control,
  });
  const error = fieldState.error?.message ?? formState.errors.root?.message;
  function onChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const next = formatPhoneEdit(
      input.value,
      field.value,
      input.selectionStart ?? input.value.length,
      (event.nativeEvent as InputEvent).inputType,
    );
    input.value = localizeDigits(formatPhone(next.digits), locale);
    input.setSelectionRange(next.cursor, next.cursor);
    field.onChange(next.digits);
  }
  const invalid = Boolean(error);
  const labelText = t("phone.label");
  const placeholder = t("phone.placeholder");

  const displayPhone = localizeDigits(formatPhone(field.value), locale);
  return (
    <Field data-invalid={invalid}>
      <FieldLabel htmlFor="sign-in-phone">{labelText}</FieldLabel>
      <InputGroup dir="ltr">
        <InputGroupAddon>
          <Phone aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          {...field}
          id="sign-in-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={placeholder}
          aria-invalid={invalid}
          aria-describedby={error ? "sign-in-phone-error" : undefined}
          value={displayPhone}
          onChange={onChange}
        />
      </InputGroup>
      <SignInFieldError id="sign-in-phone-error" error={error} />
    </Field>
  );
}
