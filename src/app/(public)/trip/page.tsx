import { RiderAccess } from "@features/auth";
import { NeshanMapResourceHints } from "@common/NeshanMap";
import { TripEntryView, parseTripEntry } from "@features/trip";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("trip");
  return { title: t("tourist"), alternates: { canonical: "/trip" } };
}
export default async function Page({ searchParams }: PageProps<"/trip">) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") query.set(key, value);
  }
  return (
    <>
      <NeshanMapResourceHints />
      <RiderAccess
        access="registered"
        continueTo={query.size ? "/trip?" + query : "/trip"}
      >
        <TripEntryView entry={parseTripEntry(query)} />
      </RiderAccess>
    </>
  );
}
