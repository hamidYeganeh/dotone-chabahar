import { SignInView } from "@features/auth";
import { getTranslations } from "next-intl/server";

export async function generateMetadata() {
  const t = await getTranslations("auth");
  return { title: t("header.title") };
}

export default function SignInPage() {
  return (
    <main>
      <SignInView />
    </main>
  );
}
