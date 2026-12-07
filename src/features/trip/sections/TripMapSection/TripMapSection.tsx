import { NeshanMap } from "@common/NeshanMap";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { useTripStore, useTripStoreApi } from "../../store/TripStoreProvider";
import { TripMapControls } from "./TripMapControls";

const mockRoutes: Record<
  string,
  { meters: number; points: [number, number][] }
> = {
  gwatar: {
    meters: 110000,
    points: [
      [60.67, 25.307],
      [60.81, 25.28],
      [61.09, 25.23],
      [61.18, 25.15],
    ],
  },
  pozm: {
    meters: 80000,
    points: [
      [60.64, 25.36],
      [60.58, 25.43],
      [60.46, 25.43],
      [60.39, 25.37],
    ],
  },
  "city-tour": {
    meters: 5000,
    points: [
      [60.633, 25.314],
      [60.637, 25.302],
    ],
  },
  "konarak-airport": {
    meters: 40000,
    points: [
      [60.64, 25.36],
      [60.58, 25.43],
      [60.46, 25.43],
    ],
  },
};
export function TripMapSection() {
  const t = useTranslations("trip");
  const camera = useTripStore((state) => state.camera);
  const pickup = useTripStore((state) => state.pickup);
  const destination = useTripStore((state) => state.destination);
  const destinationPreview = useTripStore((state) => state.destinationPreview);
  const step = useTripStore((state) => state.step);
  const store = useTripStoreApi();
  const initialCenter = store.getInitialState().pickup.coordinates;

  const setRouteDistance = useTripStore((state) => state.setRouteDistance);
  const setCamera = useTripStore((state) => state.setCamera);

  const showRoute = step !== "pickup" && step !== "destination";
  const origin = showRoute ? pickup?.coordinates : undefined;
  const end = showRoute ? destination?.coordinates : undefined;
  const preview = step === "destination" ? destinationPreview : null;
  const mapDestination = showRoute ? destination : preview;

  useEffect(() => {
    camera?.showJourney(
      pickup.coordinates,
      mapDestination?.coordinates ?? null,
      showRoute,
    );
    if (!showRoute)
      camera?.moveTo(preview?.coordinates ?? pickup.coordinates, 17);
  }, [camera, mapDestination, pickup, preview, showRoute]);

  useEffect(() => {
    if (!camera || !origin || !end || !destination) return;
    const route = mockRoutes[destination.id];
    camera.showRoute([
      [origin.lng, origin.lat],
      ...(route?.points ?? []),
      [end.lng, end.lat],
    ]);
    setRouteDistance(route?.meters ?? null);
    return () => {
      camera.showRoute([]);
      setRouteDistance(null);
    };
  }, [camera, origin, end, destination, setRouteDistance]);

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
        center={[initialCenter.lng, initialCenter.lat]}
        zoom={17}
        showNavigation={false}
        onReady={setCamera}
        className="absolute inset-0 bg-[color-mix(in_srgb,var(--muted)_50%,var(--border))]"
        labels={labels}
      />
      <TripMapControls />
    </div>
  );
}
