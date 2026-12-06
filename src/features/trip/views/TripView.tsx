"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { TripMapSection } from "../sections/TripMapSection";
import { TripPickupSection } from "../sections/TripPickupSection";
import { createTripStore } from "../store/trip-store";

export function TripView() {
  const t = useTranslations("trip");
  const [store] = useState(createTripStore);

  return (
    <section
      aria-label={t("tourist")}
      className="relative isolate flex h-[calc(100dvh-var(--spacing-theme-safe-top))] flex-col bg-muted"
    >
      <TripMapSection store={store} />
      <TripPickupSection store={store} />
    </section>
  );
}
