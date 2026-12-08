"use client";

import {
  shift,
  transition,
  useShouldReduceMotion,
  useTempoTransition,
} from "@animate-ui/react/utils/motion";
import { motion, useIsPresent, usePresenceData } from "motion/react";
import type { ReactNode } from "react";
export function StepPanel({ children }: { children: ReactNode }) {
  const present = useIsPresent();
  const direction: number = usePresenceData() ?? 1;
  const reduce = useShouldReduceMotion();
  const enter = useTempoTransition(
    reduce ? transition.fade : transition.panelIn,
  );
  const leave = useTempoTransition(
    reduce ? transition.fade : transition.panelOut,
  );
  const offset = reduce ? 0 : shift.step;

  return (
    <motion.div
      className="min-h-0 flex-auto [scrollbar-width:none] overflow-x-hidden overflow-y-auto"
      inert={!present}
      custom={direction}
      variants={{
        hidden: (travel: number) => ({
          opacity: 0,
          x: -travel * offset,
        }),
        visible: { opacity: 1, x: 0, transition: enter },
        leaving: (travel: number) => ({
          opacity: 0,
          x: travel * offset,
          transition: leave,
        }),
      }}
      initial="hidden"
      animate="visible"
      exit="leaving"
    >
      {children}
    </motion.div>
  );
}
