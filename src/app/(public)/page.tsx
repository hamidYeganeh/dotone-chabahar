import { RiderAccess } from "@features/auth";
import { findHotel } from "@features/trip";
import { HomeRiderContent } from "./HomeRiderContent";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home");

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const { hotel } = await searchParams;
  const pickup = findHotel(hotel);
  const query = pickup ? new URLSearchParams({ hotel: pickup.id }) : null;
  return (
    <RiderAccess access="registered" continueTo={query ? "/?" + query : "/"}>
      <HomeRiderContent hotel={pickup?.id} />
    </RiderAccess>
  );
}
