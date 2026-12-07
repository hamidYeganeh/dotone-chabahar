"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@kit/Button";
import { DatePicker } from "@kit/DatePicker";
import { Field, FieldError, FieldGroup, FieldLabel } from "@kit/Field";
import { saveMockProfile } from "@lib/mock-session";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@kit/InputGroup";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@kit/Select";
import { UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { profileSchema } from "./AuthProfileForm.schema";

const genders = ["male", "female"] as const;
const fieldClass = "min-h-11 w-full rounded-theme-lg bg-muted";

export function AuthProfileForm() {
  const router = useRouter();
  const t = useTranslations("auth");
  const {
    control,
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError,
  } = useForm({
    defaultValues: { firstName: "", lastName: "", birthDate: "" },
    resolver: zodResolver(
      profileSchema({
        firstName: t("profile.errors.firstName"),
        lastName: t("profile.errors.lastName"),
        birthDate: t("profile.errors.birthDate"),
        gender: t("profile.errors.gender"),
      }),
    ),
  });

  const submit = handleSubmit(async (values) => {
    try {
      saveMockProfile(values);
      router.replace("/", { transitionTypes: ["slide"] });
    } catch {
      setError("root", { message: t("profile.errors.submit") });
    }
  });

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex flex-1 flex-col gap-theme-md"
    >
      <FieldGroup className="gap-theme-sm">
        {(["firstName", "lastName"] as const).map((name) => (
          <Field key={name} data-invalid={Boolean(errors[name])}>
            <FieldLabel htmlFor={name}>
              {t(`profile.${name}`)} <span className="text-destructive">*</span>
            </FieldLabel>
            <InputGroup className={fieldClass}>
              <InputGroupInput
                id={name}
                required
                aria-invalid={Boolean(errors[name])}
                autoComplete={
                  name === "firstName" ? "given-name" : "family-name"
                }
                placeholder={t(`profile.placeholders.${name}`)}
                {...register(name)}
              />
              <InputGroupAddon align="inline-end">
                <UserRound aria-hidden />
              </InputGroupAddon>
            </InputGroup>
            {errors[name]?.message && (
              <FieldError>{errors[name].message}</FieldError>
            )}
          </Field>
        ))}
        <Controller
          name="birthDate"
          control={control}
          render={({ field }) => (
            <Field data-invalid={Boolean(errors.birthDate)}>
              <FieldLabel htmlFor={field.name}>
                {t("profile.birthDate")}
              </FieldLabel>
              <DatePicker
                id={field.name}
                birthday
                className={fieldClass}
                onBlur={field.onBlur}
                aria-invalid={Boolean(errors.birthDate)}
                value={
                  field.value ? new Date(field.value + "T12:00:00") : undefined
                }
                onChange={(date) =>
                  field.onChange(
                    [
                      date.getFullYear(),
                      String(date.getMonth() + 1).padStart(2, "0"),
                      String(date.getDate()).padStart(2, "0"),
                    ].join("-"),
                  )
                }
              />
              {errors.birthDate?.message && (
                <FieldError>{errors.birthDate.message}</FieldError>
              )}
            </Field>
          )}
        />
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <Field data-invalid={Boolean(errors.gender)}>
              <FieldLabel htmlFor={field.name}>
                {t("profile.gender")}{" "}
                <span className="text-destructive">*</span>
              </FieldLabel>
              <Select
                value={field.value ?? null}
                onValueChange={(value) => field.onChange(value ?? undefined)}
                items={genders.map((value) => ({
                  value,
                  label: t(`profile.${value}`),
                }))}
              >
                <SelectTrigger
                  id={field.name}
                  ref={field.ref}
                  onBlur={field.onBlur}
                  aria-required
                  aria-invalid={Boolean(errors.gender)}
                  className={fieldClass}
                >
                  <SelectValue placeholder={t("profile.select")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {genders.map((value) => (
                      <SelectItem key={value} value={value}>
                        {t(`profile.${value}`)}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.gender?.message && (
                <FieldError>{errors.gender.message}</FieldError>
              )}
            </Field>
          )}
        />
      </FieldGroup>
      {errors.root?.message && <FieldError>{errors.root.message}</FieldError>}
      <Button type="submit" shape="rounded" isPending={isSubmitting}>
        {t("profile.submit")}
      </Button>
      <footer className="text-center typography-body-xs">
        <p>{t("footer.company")}</p>
        <p className="text-muted-foreground">{t("footer.version")}</p>
      </footer>
    </form>
  );
}
