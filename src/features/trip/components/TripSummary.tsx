import { useTripStore } from "../store/TripStoreProvider";
import { formatFare } from "../data/services";
import { TripItinerary } from "./TripItinerary";

import { routeFare } from "../data/places";
export function TripSummary() {
  const service = useTripStore((state) => state.service);
  const id = useTripStore((s) => s.destination?.id);
  const count = useTripStore((s) => s.carCount);
  return (
    <div className="flex flex-col gap-theme-sm">
      <TripItinerary />
      {service && (
        <p className="flex justify-between border-t pt-theme-xs typography-body-sm">
          <span>کرایه کل سفر</span>
          <span>{routeFare(id, count) ?? formatFare(service)} تومان</span>
        </p>
      )}
    </div>
  );
}
