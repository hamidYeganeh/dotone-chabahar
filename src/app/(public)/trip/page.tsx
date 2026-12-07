import { TripView, findHotel, hotels } from "@features/trip";
import { getRiderTrip } from "@app/api/trips/_repository";
import { cookies } from "next/headers";

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("trip");
  return { title: t("tourist"), alternates: { canonical: "/trip" } };
}
export default async function TripPage({ searchParams }: PageProps<"/trip">) {
  const { hotel: id } = await searchParams;
  const hotel =
    id === undefined && process.env.TRIP_DISPATCH_MODE !== "manual"
      ? hotels[0]
      : findHotel(id);
  if (!hotel) {
    return (
      <main dir="rtl" className="space-y-theme-md p-theme-md">
        <h1 className="typography-body-lg/Medium">
          {id === undefined ? "مبدأ سفر" : "شناسه هتل معتبر نیست"}
        </h1>
        <p className="typography-body-sm text-muted-foreground">
          برای شروع سفر، کد QR هتل را اسکن کنید.
        </p>
      </main>
    );
  }
  const cookie = (await cookies()).get("trip-" + hotel.id);
  const request = cookie ? getRiderTrip(cookie.value) : null;
  return <TripView key={hotel.id} hotel={hotel} request={request} />;
}
