import { NeshanMap } from "@common/NeshanMap";
import { ENV } from "@lib/env";
import { LocateFixed, MapPinCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useStore } from "zustand";
import type { TripStore } from "../../store/trip-store";
import { TripMapControls } from "./TripMapControls";

const chabahar = [60.643, 25.292] as const;

export function TripMapSection({ store }: { store: TripStore }) {
  const t = useTranslations("trip");
  const camera = useStore(store, (state) => state.camera);
  const pickup = useStore(store, (state) => state.pickup);
  const { setCamera, setMoving } = store.getState();

  useEffect(() => {
    if (!camera) return;
    const unsubscribe = camera.subscribeToMovement(setMoving);
    setMoving(camera.isMoving());
    return unsubscribe;
  }, [camera, setMoving]);

  const labels = {
    title: t("map.title"),
    zoomIn: t("map.zoomIn"),
    zoomOut: t("map.zoomOut"),
    unavailable: t("map.unavailable"),
    loading: t("map.loading"),
    error: t("map.error"),
    retry: t("map.retry"),
  };
  return (
    <div className="contents">
      <NeshanMap
        apiKey={ENV.neshan.apiKey}
        center={chabahar}
        zoom={12}
        showNavigation={false}
        onReady={setCamera}
        className="absolute inset-0 bg-[color-mix(in_srgb,var(--muted)_50%,var(--border))]"
        labels={labels}
      />
      <TripMapControls camera={camera} />
      {camera && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-info/10 text-theme-info-950"
        >
          {pickup ? (
            <MapPinCheck className="size-5 stroke-[2.5]" />
          ) : (
            <LocateFixed className="size-5 stroke-[2.5]" />
          )}
        </div>
      )}
    </div>
  );
}
