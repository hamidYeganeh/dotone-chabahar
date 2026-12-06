import { SignInView } from "@features/auth";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata() {
  const t = await getTranslations("auth");
  return { title: t("header.title") };
}

export default function SignInPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main>
      <SignInView />
    </main>
  );
}
