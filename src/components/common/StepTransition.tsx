"use client";

import {
  shift,
  transition,
  useShouldReduceMotion,
  useTempoTransition,
} from "@animate-ui/react/utils/motion";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  usePresenceData,
} from "motion/react";
import type { ReactNode, Ref } from "react";

function StepPanel({
  children,
  ref,
}: {
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}) {
  const present = useIsPresent();
  const direction: number = usePresenceData() ?? 1;
  const reduce = useShouldReduceMotion();
  const enter = useTempoTransition(
    reduce ? transition.fade : transition.panelIn,
  );
  const exit = useTempoTransition(
    reduce ? transition.fade : transition.panelOut,
  );
  const offset = reduce ? 0 : shift.step;

  return (
    <motion.div
      ref={ref}
      className="flex min-h-0 min-w-0 [scrollbar-width:none] flex-col overflow-y-auto"
      inert={!present}
      custom={direction}
      variants={{
        before: (travel: number) => ({
          opacity: 0,
          transform: `translateX(${-travel * offset}px)`,
        }),
        active: { opacity: 1, transform: "none", transition: enter },
        after: (travel: number) => ({
          opacity: 0,
          transform: `translateX(${travel * offset}px)`,
          transition: exit,
        }),
      }}
      initial="before"
      animate="active"
      exit="after"
    >
      {children}
    </motion.div>
  );
}

export function StepTransition({
  step,
  direction = 1,
  children,
}: {
  step: string;
  direction?: number;
  children: ReactNode;
}) {
  return (
    <div className="relative grid min-h-0 min-w-0 flex-1 overflow-x-clip">
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        <StepPanel key={step}>{children}</StepPanel>
      </AnimatePresence>
    </div>
  );
}
