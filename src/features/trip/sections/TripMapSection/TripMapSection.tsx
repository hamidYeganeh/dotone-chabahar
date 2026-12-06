import { mapPinStyles, NeshanMap } from "@common/NeshanMap";
import { ENV } from "@lib/env";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useStore } from "zustand";
import type { TripStore } from "../../store/trip-store";
import { TripMapControls } from "./TripMapControls";
import { TripLocateButton } from "./TripLocateButton";

const chabahar = [60.643, 25.292] as const;

export function TripMapSection({ store }: { store: TripStore }) {
  const t = useTranslations("trip");
  const camera = useStore(store, (state) => state.camera);
  const pickup = useStore(store, (state) => state.pickup);
  const destination = useStore(store, (state) => state.destination);
  const step = useStore(store, (state) => state.step);
  const { setCamera, setMoving } = store.getState();

  useEffect(() => {
    if (!camera) return;
    const unsubscribe = camera.subscribeToMovement(setMoving);
    setMoving(camera.isMoving());
    return unsubscribe;
  }, [camera, setMoving]);

  useEffect(() => {
    camera?.showJourney(
      step === "pickup" ? null : (pickup?.coordinates ?? null),
      step === "ride" ? (destination?.coordinates ?? null) : null,
      step === "ride",
    );
  }, [camera, pickup, destination, step]);

  const labels = {
    title: t("title"),
    origin: t("flow.originPin"),
    destination: t("flow.destinationPin"),
    zoomIn: t("map.zoomIn"),
    zoomOut: t("map.zoomOut"),
    unavailable: t("map.unavailable"),
    loading: t("map.loading"),
    error: t("map.error"),
    retry: t("map.retry"),
  };
  return (
    <div className="relative min-h-0 flex-1">
      <NeshanMap
        apiKey={ENV.neshan.apiKey}
        center={chabahar}
        zoom={15}
        showNavigation={false}
        onReady={setCamera}
        className="absolute inset-0 bg-[color-mix(in_srgb,var(--muted)_50%,var(--border))]"
        labels={labels}
      />
      <TripMapControls store={store} />
      {step !== "ride" && <TripLocateButton store={store} />}
      {camera && step !== "ride" && (
        <div
          aria-hidden="true"
          data-stop={step}
          className={`${mapPinStyles.pin} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full group-has-[[data-trip-panel=search]]/trip:hidden`}
        >
          <span>
            {t(step === "pickup" ? "flow.originPin" : "flow.destinationPin")}
          </span>
        </div>
      )}
    </div>
  );
}
