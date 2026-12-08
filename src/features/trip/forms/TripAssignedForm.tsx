import { TripActions } from "../components/TripActions";
import { motion, useReducedMotion } from "motion/react";
import { Separator } from "@kit/Separator";
import { WalletCards, Phone, MessagesSquare } from "lucide-react";
import { TripItinerary } from "../components/TripItinerary";
import { TripPayment } from "../components/TripPayment";
import { cancelMockRide } from "../data/mock-rides";
import { useTripStore } from "../store/TripStoreProvider";
import { routeFare } from "../data/places";
import { formatFare } from "../data/services";
import { Button } from "@kit/Button";
import { DriverDetails } from "../components/DriverDetails";
import { useRideRequest } from "../hooks/useRideRequest";
export function TripAssignedForm() {
  const { ride, busy, error } = useRideRequest();
  const setRequest = useTripStore((s) => s.setRequest);
  const reduce = useReducedMotion();
  if (!ride?.driver) return null;
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 8 },
    shown: { opacity: 1, y: 0 },
  };
  return (
    <motion.section
      className="flex min-h-full flex-col gap-theme-sm"
      initial="hidden"
      animate="shown"
      variants={{
        shown: { transition: { staggerChildren: reduce ? 0 : 0.07 } },
      }}
    >
      <motion.div variants={item}>
        <DriverDetails
          assignedAt={ride.assignedAt ?? ride.createdAt}
          carCount={ride.carCount}
          driver={ride.driver}
          service={ride.service}
        />
      </motion.div>
      <motion.div variants={item}>
        <TripItinerary />
      </motion.div>
      <motion.div variants={item} className="flex flex-col gap-theme-sm">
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
          <Button variant="ghost" color="neutral" type="button">
            <Phone size={16} /> تماس
          </Button>
          <Button variant="ghost" color="neutral" type="button">
            <MessagesSquare size={16} /> پیام
          </Button>
        </div>
      </motion.div>
      <TripActions>
        <TripPayment ride={ride} />
        <Button
          className="rounded-theme-md"
          variant="outlined"
          isPending={busy}
          onClick={() => {
            cancelMockRide(ride.id);
            setRequest(null);
          }}
        >
          لغو سفر
        </Button>
      </TripActions>
    </motion.section>
  );
}
