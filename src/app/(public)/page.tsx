import { MockRiderScreen } from "../MockRiderScreen";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home");

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function HomePage() {
  return <MockRiderScreen screen="home" />;
}
