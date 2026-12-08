import { useTranslations } from "next-intl";
import { AuthLayout } from "../components/AuthLayout";
import { SignInFormSection } from "../sections/SignInFormSection";

export function SignInView() {
  const t = useTranslations("auth.header");
  return (
    <AuthLayout title={t("title")} description={t("description")}>
      <SignInFormSection />
    </AuthLayout>
  );
}
