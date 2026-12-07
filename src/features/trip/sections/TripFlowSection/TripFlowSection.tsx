"use client";

import {
  blur,
  ReducedMotionConfig,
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
import type { ReactNode } from "react";
import { Card } from "@kit/Card";
import { useState, useRef } from "react";
import type { PointerEvent, MouseEvent } from "react";
import { TripStatusBanner, TripAdBanner } from "../../components/ArrivalBanner";
import { TripDestinationForm } from "../../forms/TripDestinationForm";
import { TripRideForm } from "../../forms/TripRideForm";
import { useTripStore, useTripStoreApi } from "../../store/TripStoreProvider";

import { TripPickupForm } from "../../forms/TripPickupForm";
import { TripPendingForm } from "../../forms/TripPendingForm";
import { TripFeedbackForm } from "../../forms/TripFeedbackForm";
import { TripAssignedForm } from "../../forms/TripAssignedForm";
import { TripOptionsForm } from "../../forms/TripOptionsForm";
const panels = {
  pickup: TripPickupForm,
  destination: TripDestinationForm,
  options: TripOptionsForm,
  review: TripRideForm,
  pending: TripPendingForm,
  assigned: TripAssignedForm,
  completed: TripFeedbackForm,
};
const heights = ["max-h-[32%]", "max-h-[58%]", "h-[87%] max-h-[87%]"];
const stepOrder = [
  "pickup",
  "destination",
  "options",
  "review",
  "pending",
  "assigned",
  "completed",
];

function StepPanel({ children }: { children: ReactNode }) {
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
  const filter = reduce ? "none" : blur.panel;
  return (
    <motion.div
      className="min-h-0 flex-auto [scrollbar-width:none] overflow-x-hidden overflow-y-auto"
      inert={!present}
      custom={direction}
      variants={{
        hidden: (travel: number) => ({
          opacity: 0,
          x: -travel * offset,
          filter,
        }),
        visible: { opacity: 1, x: 0, filter: "none", transition: enter },
        leaving: (travel: number) => ({
          opacity: 0,
          x: travel * offset,
          filter,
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

export function TripFlowSection() {
  const step = useTripStore((state) => state.step);
  const ride = useTripStore((state) => state.submitted);
  const canSwipe = step === "destination";
  const Panel = panels[step];
  const [motionState, setMotionState] = useState({ step, direction: 1 });
  const store = useTripStoreApi();
  const snap = useTripStore((s) => s.snap);
  const setSnap = (snap: number | null) => store.setState({ snap });
  const [dragHeight, setDragHeight] = useState<number>();
  const sheet = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointer: number; y: number; height: number } | null>(
    null,
  );
  const dragged = useRef(false);

  if (motionState.step !== step) {
    setDragHeight(undefined);
    setMotionState({
      step,
      direction: Math.sign(
        stepOrder.indexOf(step) - stepOrder.indexOf(motionState.step),
      ),
    });
  }
  function changeSnap(direction: number, cycle = false) {
    const current =
      snap ??
      (sheet.current?.querySelector('[data-search-open="true"]') ? 2 : 1);
    setSnap(
      cycle
        ? (current + 1) % heights.length
        : Math.min(2, Math.max(0, current + direction)),
    );
  }

  function begin(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || !sheet.current) return;
    drag.current = {
      pointer: event.pointerId,
      y: event.clientY,
      height: sheet.current.getBoundingClientRect().height,
    };
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    const available = sheet.current?.parentElement?.clientHeight;
    if (!start || start.pointer !== event.pointerId || !available) return;
    const distance = start.y - event.clientY;
    if (Math.abs(distance) < 6 && !dragged.current) return;
    dragged.current = true;
    setDragHeight(
      Math.min(
        available * 0.87,
        Math.max(available * 0.25, start.height + distance),
      ),
    );
  }

  function end(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current;
    if (!start || start.pointer !== event.pointerId) return;
    const distance = start.y - event.clientY;
    drag.current = null;
    setDragHeight(undefined);
    if (event.type === "pointerup" && Math.abs(distance) >= 20) {
      dragged.current = true;
      changeSnap(Math.sign(distance));
    }
  }

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (!dragged.current || event.detail === 0) changeSnap(1, true);
    dragged.current = false;
  }

  const defaultHeight =
    step === "completed"
      ? "h-[94%] max-h-[94%]"
      : step === "assigned"
        ? "max-h-[72%]"
        : heights[1];
  const heightClass =
    snap === null
      ? defaultHeight +
        " has-[[data-search-open=true]]:h-[87%] has-[[data-search-open=true]]:max-h-[87%]"
      : snap === 1
        ? "h-[58%] max-h-[58%]"
        : heights[snap];

  return (
    <Card
      ref={sheet}
      style={
        dragHeight === undefined
          ? undefined
          : { height: dragHeight, maxHeight: dragHeight, transition: "none" }
      }
      className={`relative z-10 h-auto shrink-0 gap-0 overflow-visible rounded-t-theme-2xl rounded-b-none px-theme-md pt-0 pb-[calc(var(--spacing-theme-md)+var(--spacing-theme-safe-bottom))] ring-0 [interpolate-size:allow-keywords] motion-safe:transition-[height,max-height] motion-safe:duration-300 motion-safe:ease-(--motion-surface-ease) ${heightClass}`}
    >
      {step !== "completed" && (ride || step === "review") && (
        <aside className="absolute inset-x-theme-sm bottom-full mb-theme-xs">
          {ride ? (
            <TripStatusBanner key={ride.id} ride={ride} />
          ) : (
            <TripAdBanner />
          )}
        </aside>
      )}
      {canSwipe ? (
        <button
          type="button"
          aria-label="تغییر ارتفاع پنل سفر"
          onPointerDown={begin}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
          onClick={toggle}
          onKeyDown={(event) => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            changeSnap(event.key === "ArrowUp" ? 1 : -1);
          }}
          className="grid h-8 w-full shrink-0 cursor-grab touch-none place-items-center active:cursor-grabbing"
        >
          <span className="h-1 w-8 rounded-full bg-border" />
        </button>
      ) : (
        <div aria-hidden className="grid h-7 shrink-0 place-items-center">
          <span className="h-1 w-8 rounded-full bg-border" />
        </div>
      )}
      <ReducedMotionConfig>
        <AnimatePresence
          initial={false}
          mode="wait"
          custom={motionState.direction}
        >
          <StepPanel key={step}>
            {step === "destination" ? (
              <TripDestinationForm collapsed={snap === 0} />
            ) : (
              <Panel />
            )}
          </StepPanel>
        </AnimatePresence>
      </ReducedMotionConfig>
    </Card>
  );
}
