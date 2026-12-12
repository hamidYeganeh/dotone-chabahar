import { TripActions } from "../components/TripActions";
import { Separator } from "@kit/Separator";
import { WalletCards, Phone, MessagesSquare } from "lucide-react";
import { TripItinerary } from "../components/TripItinerary";
import { TripPayment } from "../components/TripPayment";
import { cancelMockRide } from "../data/mock-rides";
import { useTripStore } from "../store/TripStoreProvider";
import { routeFare } from "../data/places";
import { formatFare } from "../data/services";
import { TripButton } from "../components/TripButton";
import { DriverDetails } from "../components/DriverDetails";
import { useRideRequest } from "../hooks/useRideRequest";
export function TripAssignedForm() {
  const { ride, busy, error } = useRideRequest();
  const setRequest = useTripStore((s) => s.setRequest);
  if (!ride?.driver) return null;
  return (
    <section className="flex min-h-full flex-col gap-theme-sm">
      <DriverDetails
        assignedAt={ride.assignedAt ?? ride.createdAt}
        carCount={ride.carCount}
        driver={ride.driver}
        service={ride.service}
      />
      <TripItinerary />
      <div className="flex flex-col gap-theme-sm">
        <Separator />
        <section
          aria-label="هزینه سفر"
          className="flex items-center justify-between gap-theme-sm typography-body-sm"
        >
          <span className="flex items-center gap-theme-xs text-muted-foreground">
            <WalletCards size={16} /> روش پرداخت · درگاه پرداخت
          </span>
          <strong className="typography-body-sm/Medium">
            {routeFare(ride.destination, ride.carCount) ??
              formatFare(ride.service)}{" "}
            تومان
          </strong>
        </section>
        <Separator />
        {error && (
          <p role="alert" className="typography-body-xs">
            {error}
          </p>
        )}
        <div className="grid grid-cols-2 divide-x py-2 text-sm">
          <TripButton variant="ghost" color="neutral" type="button">
            <Phone size={16} /> تماس
          </TripButton>
          <TripButton variant="ghost" color="neutral" type="button">
            <MessagesSquare size={16} /> پیام
          </TripButton>
        </div>
      </div>
      <TripActions>
        <TripPayment ride={ride} />
        <TripButton
          variant="outlined"
          isPending={busy}
          onClick={() => {
            cancelMockRide(ride.id);
            setRequest(null);
          }}
        >
          لغو سفر
        </TripButton>
      </TripActions>
    </section>
  );
}
