"use client";

import type { TripMode } from "@lib/trip-mode";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { TripMapSection } from "../sections/TripMapSection";
import { TripPickupSection } from "../sections/TripPickupSection";
import { createTripStore } from "../store/trip-store";

export function TripView({ mode }: { mode: TripMode }) {
  const t = useTranslations("trip");
  const [store] = useState(createTripStore);

  const modeText = t(mode);
  return (
    <section
      aria-label={modeText}
      className="relative isolate flex h-[calc(100dvh-var(--spacing-theme-safe-top))] flex-col bg-muted"
    >
      <TripMapSection store={store} />
      <TripPickupSection store={store} />
    </section>
  );
}
