import { Button } from "@kit/Button";
import { useTranslations } from "next-intl";

type SignInFormFooterProps = {
  isCodeStep: boolean;
  verified: boolean;
  pending?: boolean;
};

export function SignInFormFooter({
  isCodeStep,
  verified,
  pending,
}: SignInFormFooterProps) {
  const t = useTranslations("auth");

  const submitText = t(isCodeStep ? "otp.submit" : "phone.submit");
  const companyText = t("footer.company");
  const versionText = t("footer.version");
  return (
    <div className="mt-auto flex flex-col gap-4 pt-8">
      <Button
        type="submit"
        shape="rounded"
        disabled={verified}
        isPending={pending}
      >
        {submitText}
      </Button>
      <footer className="flex flex-col items-center gap-0.5 text-center typography-body-xs">
        <p>{companyText}</p>
        <p className="text-muted-foreground">{versionText}</p>
      </footer>
    </div>
  );
}
