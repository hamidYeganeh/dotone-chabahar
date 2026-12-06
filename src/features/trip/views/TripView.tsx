import { NeshanMap } from "@common/NeshanMap";
import { ENV } from "@lib/env";
import type { TripMode } from "@lib/trip-mode";
import { useTranslations } from "next-intl";

export const TripView = ({ mode }: { mode: TripMode }) => {
  const t = useTranslations("trip");

  return (
    <section
      aria-label={t(mode)}
      className="flex h-[calc(100dvh-var(--spacing-theme-safe-top))] flex-col pb-theme-safe-bottom"
    >
      <NeshanMap
        apiKey={ENV.neshan.apiKey}
        center={[60.643, 25.292]}
        zoom={12}
        labels={{
          title: t("mapTitle"),
          zoomIn: t("zoomIn"),
          zoomOut: t("zoomOut"),
          unavailable: t("mapUnavailable"),
          loading: t("mapLoading"),
          error: t("mapError"),
        }}
      />
    </section>
  );
};
