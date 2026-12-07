"use client";

import { useVisualViewportHeight } from "@lib/hooks/useVisualViewportHeight";
import { useTranslations } from "next-intl";
import { TripMapSection } from "../sections/TripMapSection";
import { TripFlowSection } from "../sections/TripFlowSection/TripFlowSection";
import { TripStoreProvider } from "../store/TripStoreProvider";

import type { TripInitialState } from "../store/TripStoreProvider";
export function TripView({
  hotel,
  request,
  initialDestination,
  scope,
}: TripInitialState) {
  const t = useTranslations("trip");
  const container = useVisualViewportHeight("--trip-height");

  return (
    <section
      ref={container}
      dir="rtl"
      aria-label={t("tourist")}
      className="group/trip relative isolate flex h-[calc(var(--trip-height,100dvh)-var(--spacing-theme-safe-top))] w-full flex-col overflow-hidden overscroll-none bg-muted pointer-coarse:[&_input]:typography-body-md/Medium"
    >
      <TripStoreProvider
        scope={scope}
        hotel={hotel}
        request={request}
        initialDestination={initialDestination}
      >
        <TripMapSection />
        <TripFlowSection />
      </TripStoreProvider>
    </section>
  );
}
