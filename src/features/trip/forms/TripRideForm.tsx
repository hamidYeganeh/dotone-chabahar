import { TripActions } from "../components/TripActions";
import { Button } from "@kit/Button";
import { useTripStore } from "../store/TripStoreProvider";
import { arrivalTime } from "../data/booking";
import { Clock3 } from "lucide-react";
import { TripSummary } from "../components/TripSummary";
import { useRideRequest } from "../hooks/useRideRequest";
export function TripRideForm() {
  const { busy, error, changeRequest } = useRideRequest();
  const count = useTripStore((s) => s.carCount);
  const time = useTripStore((s) => s.scheduledAt);
  return (
    <section className="flex min-h-full flex-col gap-theme-sm">
      <h2 className="typography-body-md/Medium">بررسی سفر</h2>
      <TripSummary />
      <p className="typography-body-sm">
        {count.toLocaleString("fa-IR")} خودرو
      </p>
      <p className="flex gap-theme-xs typography-body-sm text-muted-foreground">
        <Clock3 size={16} />
        {time
          ? "زمان رسیدن خودرو: " + arrivalTime(time)
          : "زمان رسیدن خودرو: ۴۵ دقیقه پس از ثبت درخواست"}
      </p>
      {error && (
        <p role="alert" className="typography-body-xs">
          {error}
        </p>
      )}
      <TripActions>
        <Button
          className="w-full rounded-theme-md"
          isPending={busy}
          onClick={changeRequest}
        >
          درخواست سفر
        </Button>
      </TripActions>
    </section>
  );
}
