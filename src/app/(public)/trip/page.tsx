import { TripView } from "@features/trip";
import { TOURIST_TRIP_MODE } from "@lib/trip-mode";
import { notFound } from "next/navigation";

export default async function TripPage({ searchParams }: PageProps<"/trip">) {
  const { mode = TOURIST_TRIP_MODE } = await searchParams;

  switch (mode) {
    case TOURIST_TRIP_MODE:
    case "standard":
    case "hourly":
      return <TripView mode={TOURIST_TRIP_MODE} />;
    default:
      notFound();
  }
}
