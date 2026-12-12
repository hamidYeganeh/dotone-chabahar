import { TripActions } from "../components/TripActions";
import { TripButton } from "../components/TripButton";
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
        <TripButton variant="outlined" isPending={busy} onClick={changeRequest}>
          لغو درخواست
        </TripButton>
      </TripActions>
    </section>
  );
}
