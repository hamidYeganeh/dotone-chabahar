import { MockRiderScreen } from "../../MockRiderScreen";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("trip");
  return { title: t("tourist"), alternates: { canonical: "/trip" } };
}
export default async function Page({ searchParams }: PageProps<"/trip">) {
  const { hotel, destination } = await searchParams;
  return (
    <MockRiderScreen
      screen="trip"
      hotel={typeof hotel === "string" ? hotel : undefined}
      destination={typeof destination === "string" ? destination : undefined}
    />
  );
}
