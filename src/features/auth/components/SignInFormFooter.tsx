import { Button } from "@kit/Button";
import { useTranslations } from "next-intl";

type SignInFormFooterProps = {
  isCodeStep: boolean;
  verified: boolean;
};

export function SignInFormFooter({
  isCodeStep,
  verified,
}: SignInFormFooterProps) {
  const t = useTranslations("auth");

  const contentText = t.rich("footer.agreement", {
    terms: function (chunks) {
      return <strong className="underline">{chunks}</strong>;
    },
  });
  const contentText2 = t(isCodeStep ? "otp.submit" : "phone.submit");
  const companyText = t("footer.company");
  const versionText = t("footer.version");
  return (
    <div className="mt-auto flex flex-col gap-4 pt-8">
      <p className="text-[10px] leading-4">{contentText}</p>
      <Button type="submit" shape="rounded" disabled={verified}>
        {contentText2}
      </Button>
      <footer className="flex flex-col items-center gap-0.5 text-center typography-body-xs">
        <p>{companyText}</p>
        <p className="text-muted-foreground">{versionText}</p>
      </footer>
    </div>
  );
}
