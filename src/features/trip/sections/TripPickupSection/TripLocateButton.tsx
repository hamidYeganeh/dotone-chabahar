import { Button } from "@kit/Button";
import { LocateFixed } from "lucide-react";
import { useTranslations } from "next-intl";
import { useStore } from "zustand";
import type { TripStore } from "../../store/trip-store";

export function TripLocateButton({ store }: { store: TripStore }) {
  const t = useTranslations("trip");
  const camera = useStore(store, (state) => state.camera);
  const locating = useStore(store, function select(state) {
    return state.locationStatus === "locating";
  });

  function locate() {
    const { camera, locationStatus, setLocationStatus } = store.getState();
    if (!camera || locationStatus === "locating") return;
    if (!navigator.geolocation) {
      setLocationStatus("failed");
      return;
    }

    setLocationStatus("locating");
    navigator.geolocation.getCurrentPosition(
      function onLocation({ coords }) {
        if (store.getState().camera !== camera) return;
        setLocationStatus("idle");
        camera.moveTo({ lng: coords.longitude, lat: coords.latitude }, 16);
      },
      function onLocationError() {
        if (store.getState().camera !== camera) return;
        setLocationStatus("failed");
      },
      { timeout: 10000 },
    );
  }

  const currentLocationText = t("location.current");
  return (
    <Button
      aria-label={currentLocationText}
      color="neutral"
      shape="rounded"
      isIconOnly
      size="md"
      className="absolute bottom-full left-4 mb-4 bg-background hover:bg-muted"
      onClick={locate}
      isPending={locating}
      disabled={!camera}
    >
      <LocateFixed aria-hidden="true" className="size-5" />
    </Button>
  );
}
