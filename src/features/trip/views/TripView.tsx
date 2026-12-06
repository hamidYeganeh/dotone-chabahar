"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { TripMapSection } from "../sections/TripMapSection";
import { TripFlowSection } from "../sections/TripFlowSection/TripFlowSection";
import { createTripStore } from "../store/trip-store";

export function TripView() {
  const t = useTranslations("trip");
  const [store] = useState(createTripStore);
  const container = useRef<HTMLElement>(null);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    function resize() {
      if (viewport?.scale === 1) {
        container.current?.style.setProperty(
          "--trip-height",
          `${viewport.height}px`,
        );
      }
    }
    resize();
    viewport.addEventListener("resize", resize);
    return () => viewport.removeEventListener("resize", resize);
  }, []);

  return (
    <section
      ref={container}
      dir="rtl"
      aria-label={t("tourist")}
      className="group/trip relative isolate flex h-[calc(var(--trip-height,100dvh)-var(--spacing-theme-safe-top))] w-full flex-col overflow-hidden overscroll-none bg-muted pointer-coarse:[&_input]:text-base"
    >
      <TripMapSection store={store} />
      <TripFlowSection store={store} />
    </section>
  );
}
