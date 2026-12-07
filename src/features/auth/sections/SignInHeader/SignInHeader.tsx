import { Logo } from "@common/Logo";
import { useTranslations } from "next-intl";

export function SignInHeader({ profile }: { profile?: boolean }) {
  const t = useTranslations("auth");

  const wordmarkText = t("header.wordmark");
  const titleText = t(profile ? "profile.title" : "header.title");
  const descriptionText = t(
    profile ? "profile.description" : "header.description",
  );
  return (
    <header className="min-h-[27dvh] pt-theme-safe-top">
      <div className="mx-auto flex min-h-[calc(27dvh-var(--spacing-theme-safe-top))] w-full max-w-xl flex-col justify-between gap-8 px-6 pt-10 pb-7">
        <div className="flex items-center justify-between">
          <p className="typography-heading-h4">
            {wordmarkText}
            <span className="text-theme-secondary">!</span>
          </p>
          <Logo alt="" className="h-auto w-8" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1 id="sign-in-title" className="typography-body-md/Medium">
            {titleText}
          </h1>
          <p className="typography-body-xs leading-6 text-theme-neutral-200">
            {descriptionText}
          </p>
        </div>
      </div>
    </header>
  );
}
