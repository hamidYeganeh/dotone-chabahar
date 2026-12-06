import { TripView } from "@features/trip";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("trip");
  return { title: t("tourist"), alternates: { canonical: "/trip" } };
}

export default function TripPage() {
  return <TripView />;
}
