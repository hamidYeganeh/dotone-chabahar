import { motion, useReducedMotion } from "motion/react";
import { Separator } from "@kit/Separator";
import { WalletCards } from "lucide-react";
import { TripItinerary } from "../components/TripItinerary";
import { routeFare } from "../data/places";
import { formatFare } from "../data/services";
import { Button } from "@kit/Button";
import { DriverDetails } from "../components/DriverDetails";
import { useRideRequest } from "../hooks/useRideRequest";
export function TripAssignedForm() {
  const { ride, busy, error, changeRequest } = useRideRequest();
  const reduce = useReducedMotion();
  if (!ride?.driver) return null;
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 8 },
    shown: { opacity: 1, y: 0 },
  };
  return (
    <motion.section
      className="flex flex-col gap-theme-sm"
      initial="hidden"
      animate="shown"
      variants={{
        shown: { transition: { staggerChildren: reduce ? 0 : 0.07 } },
      }}
    >
      <motion.div variants={item}>
        <DriverDetails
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
            <WalletCards size={16} /> هزینه سفر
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
        <Button
          className="w-full rounded-theme-md"
          variant="outlined"
          isPending={busy}
          onClick={changeRequest}
        >
          پایان سفر
        </Button>
      </motion.div>
    </motion.section>
  );
}
