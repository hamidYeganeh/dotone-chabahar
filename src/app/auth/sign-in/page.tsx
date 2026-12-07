import { MockRiderScreen } from "../../MockRiderScreen";
import { getTranslations } from "next-intl/server";
export async function generateMetadata() {
  const t = await getTranslations("auth");
  return { title: t("header.title") };
}

export default async function Page({
  searchParams,
}: PageProps<"/auth/sign-in">) {
  const { hotel, destination } = await searchParams;
  return (
    <MockRiderScreen
      screen="auth"
      hotel={typeof hotel === "string" ? hotel : undefined}
      destination={typeof destination === "string" ? destination : undefined}
    />
  );
}
