import { Card } from "@kit/Card";
import type { TripStore } from "../../store/trip-store";
import { TripLocateButton } from "./TripLocateButton";
import { TripPickupForm } from "./TripPickupForm";

export function TripPickupSection({ store }: { store: TripStore }) {
  return (
    <div className="relative mt-auto">
      <TripLocateButton store={store} />
      <Card className="relative gap-0 rounded-t-theme-2xl rounded-b-none p-theme-md pb-[calc(var(--spacing-theme-md)+var(--spacing-theme-safe-bottom))] shadow-none ring-0">
        <div
          aria-hidden="true"
          className="mx-auto mb-theme-lg h-1 w-8 rounded-full bg-muted"
        />
        <TripPickupForm store={store} />
      </Card>
    </div>
  );
}
