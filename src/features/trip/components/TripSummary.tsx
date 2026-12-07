import { useTripStore } from "../store/TripStoreProvider";
import { services, formatFare } from "../data/services";
import { TripItinerary } from "./TripItinerary";

export function TripSummary() {
  const service = useTripStore((state) => state.service);
  return (
    <div className="flex flex-col gap-theme-sm">
      <TripItinerary />
      {service && (
        <p className="flex justify-between border-t pt-theme-xs typography-body-sm">
          <span>{services[service].name}</span>
          <span>{formatFare(service)} تومان</span>
        </p>
      )}
    </div>
  );
}
