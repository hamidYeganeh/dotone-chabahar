import { TripActions } from "../components/TripActions";
import { Button } from "@kit/Button";
import { TripItinerary } from "../components/TripItinerary";
import { useRideRequest } from "../hooks/useRideRequest";
export function TripPendingForm() {
  const { ride, busy, error, changeRequest } = useRideRequest();
  return (
    <section className="flex min-h-full flex-col gap-theme-sm">
      <h2 role="status" className="sr-only">
        در انتظار ماشین
      </h2>
      {ride && (
        <p className="typography-body-xs text-muted-foreground">
          {new Intl.DateTimeFormat("fa-IR", {
            dateStyle: "full",
            timeStyle: "short",
            timeZone: "Asia/Tehran",
          }).format(ride.createdAt)}
        </p>
      )}
      <TripItinerary />
      {error && (
        <p role="alert" className="typography-body-xs">
          {error}
        </p>
      )}
      <TripActions>
        <Button
          className="w-full rounded-theme-md"
          variant="outlined"
          isPending={busy}
          onClick={changeRequest}
        >
          لغو درخواست
        </Button>
      </TripActions>
    </section>
  );
}
