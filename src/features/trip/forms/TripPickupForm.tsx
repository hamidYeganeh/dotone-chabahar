import { Button } from "@kit/Button";
import { Hotel } from "lucide-react";
import { useTripStore } from "../store/TripStoreProvider";
export function TripPickupForm() {
  const hotel = useTripStore((state) => state.pickup);
  const confirmPickup = useTripStore((state) => state.confirmPickup);
  function confirm() {
    const url = new URL(window.location.href);
    if (url.searchParams.get("hotel") !== hotel.id) {
      url.searchParams.set("hotel", hotel.id);
      window.history.replaceState(null, "", url);
    }
    confirmPickup();
  }

  return (
    <section className="space-y-theme-md">
      <h2 className="typography-body-md/Medium">مبدأ سفر را تأیید کنید</h2>
      <div className="flex items-start gap-theme-sm rounded-theme-md border p-theme-sm">
        <Hotel size={19} />
        <div>
          <p className="typography-body-md/Medium">{hotel.name}</p>
          <p className="typography-body-sm text-muted-foreground">
            {hotel.address}
          </p>
        </div>
      </div>
      <Button className="w-full rounded-theme-md" onClick={confirm}>
        تأیید مبدأ
      </Button>
    </section>
  );
}
