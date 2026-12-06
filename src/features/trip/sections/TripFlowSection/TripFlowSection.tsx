import {
  blur,
  ReducedMotionConfig,
  shift,
  transition,
  useShouldReduceMotion,
  useTempoTransition,
} from "@animate-ui/react/utils/motion";
import styles from "./TripFlowSection.module.css";
import { Card } from "@kit/Card";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "zustand";
import { TripPlaceForm } from "../../forms/TripPlaceForm";
import { TripRideForm } from "../../forms/TripRideForm";
import type { TripStore } from "../../store/trip-store";

export function TripFlowSection({ store }: { store: TripStore }) {
  const step = useStore(store, (state) => state.step);
  const direction = useStore(store, (state) => state.direction);
  const reduce = useShouldReduceMotion();
  const enter = useTempoTransition(
    reduce ? transition.fade : transition.panelIn,
  );
  const exit = useTempoTransition(
    reduce ? transition.fade : transition.panelOut,
  );
  const distance = reduce ? 0 : shift.step;
  const filter = reduce ? "blur(0px)" : blur.panel;

  return (
    <Card
      className={`${styles.sheet} relative z-10 shrink-0 gap-0 rounded-t-theme-2xl rounded-b-none px-theme-md pt-theme-2xs pb-[calc(var(--spacing-theme-md)+var(--spacing-theme-safe-bottom))] ring-0`}
    >
      <ReducedMotionConfig>
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            className="flex min-h-0 flex-1 flex-col [&>form]:flex-1"
            variants={{
              enter: (direction: number) => ({
                opacity: 0,
                filter,
                transform: `translateX(${-direction * distance}px)`,
              }),
              active: {
                opacity: 1,
                filter: "blur(0px)",
                transform: "none",
                transition: enter,
              },
              exit: (direction: number) => ({
                opacity: 0,
                filter,
                transform: `translateX(${direction * distance}px)`,
                transition: exit,
              }),
            }}
            initial="enter"
            animate="active"
            exit="exit"
          >
            {step === "ride" ? (
              <TripRideForm store={store} />
            ) : (
              <TripPlaceForm step={step} store={store} />
            )}
          </motion.div>
        </AnimatePresence>
      </ReducedMotionConfig>
    </Card>
  );
}
