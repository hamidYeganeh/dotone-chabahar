import { RouteTimeline } from "@common/RouteTimeline";
import { useTripStore } from "../store/TripStoreProvider";

export function TripItinerary() {
  const pickup = useTripStore((state) => state.pickup);
  const destination = useTripStore((state) => state.destination);
  const meters = useTripStore((state) => state.routeDistance);
  const distance =
    meters === null
      ? undefined
      : (meters / 1000).toLocaleString("fa-IR", { maximumFractionDigits: 1 }) +
        " کیلومتر";

  return (
    <RouteTimeline
      label="مسیر سفر"
      origin={{ ...pickup, label: "مبدأ" }}
      destination={destination ? { ...destination, label: "مقصد" } : undefined}
      distance={distance}
    />
  );
}
