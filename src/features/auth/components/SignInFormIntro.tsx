import { Button } from "@kit/Button";
import { Pencil } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  formatPhone,
  localizeDigits,
} from "../forms/AuthSignInForm/AuthSignInForm.format";

type SignInFormIntroProps = {
  phone?: string;
  onEditPhone?: () => void;
};

export function SignInFormIntro({ phone, onEditPhone }: SignInFormIntroProps) {
  const t = useTranslations("auth");
  const locale = useLocale();

  const title = t(phone ? "otp.title" : "phone.title");
  const editText = t("otp.edit");
  const description = phone
    ? t.rich("otp.description", {
        number: localizeDigits(formatPhone(phone), locale),
        phone: function (chunks) {
          return <bdi dir="ltr">{chunks}</bdi>;
        },
      })
    : t("phone.description");
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <h2 className="typography-body-sm/Medium">{title}</h2>
        {phone && onEditPhone && (
          <Button
            type="button"
            variant="ghost"
            color="secondary"
            size="xs"
            onClick={onEditPhone}
          >
            <Pencil data-icon="inline-start" aria-hidden="true" />
            {editText}
          </Button>
        )}
      </div>
      <p className="typography-body-xs leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
