import { NeshanMap, type MapCoordinates } from "@common/NeshanMap";
import { ENV } from "@lib/env";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { useTripStore, useTripStoreApi } from "../../store/TripStoreProvider";
import { TripMapControls } from "./TripMapControls";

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

  const [failedRoute, setFailedRoute] = useState<string | null>(null);
  const showRoute = step !== "pickup" && step !== "destination";
  const origin = showRoute ? pickup?.coordinates : undefined;
  const end = showRoute ? destination?.coordinates : undefined;
  const routeQuery =
    origin && end
      ? new URLSearchParams({
          originLat: String(origin.lat),
          originLng: String(origin.lng),
          destinationLat: String(end.lat),
          destinationLng: String(end.lng),
        }).toString()
      : "";

  const preview = step === "destination" ? destinationPreview : null;
  const choosing = step === "destination";
  const mapDestination = showRoute ? destination : preview;

  useEffect(() => {
    if (!camera) return;
    function drop(coordinates: MapCoordinates) {
      store.getState().previewDestination({
        id: "map",
        name: "موقعیت روی نقشه",
        address: "",
        coordinates,
      });
    }
    const coordinates =
      mapDestination?.coordinates ?? (choosing ? camera.getCenter() : null);
    camera.showJourney(
      pickup.coordinates,
      coordinates,
      showRoute,
      choosing ? drop : undefined,
    );
    if (!showRoute && (!choosing || preview?.id !== "map"))
      camera.moveTo(preview?.coordinates ?? pickup.coordinates, 17);
  }, [camera, choosing, mapDestination, pickup, preview, showRoute, store]);

  useEffect(() => {
    if (preview?.id !== "map" || preview.address) return;
    const controller = new AbortController();
    const { lat, lng } = preview.coordinates;
    const fallback = lat.toFixed(5) + "، " + lng.toFixed(5);
    async function resolveAddress() {
      let address = fallback;
      try {
        const response = await fetch(
          `/api/neshan/reverse?lat=${lat}&lng=${lng}`,
          { signal: controller.signal },
        );
        if (response.ok) address = (await response.json()).address || fallback;
      } catch {
        // Keep the selected coordinates when the address service is offline.
      }
      if (
        !controller.signal.aborted &&
        store.getState().destinationPreview === preview
      )
        store.getState().previewDestination({ ...preview!, address });
    }
    void resolveAddress();
    return () => controller.abort();
  }, [preview, store]);

  useEffect(
    function loadRoute() {
      if (!camera || !routeQuery || !origin || !end) return;
      const first: [number, number] = [origin.lng, origin.lat];
      const last: [number, number] = [end.lng, end.lat];
      const request = new AbortController();
      const map = camera;

      async function drawRoute() {
        try {
          const response = await fetch(`/api/neshan/directions?${routeQuery}`, {
            signal: request.signal,
          });
          if (!response.ok) throw new Error("Route unavailable");
          const {
            coordinates,
            distance,
          }: { coordinates: [number, number][]; distance: number | null } =
            await response.json();
          if (request.signal.aborted) return;
          map.showRoute([first, ...coordinates, last]);
          setRouteDistance(distance);
          setFailedRoute(null);
        } catch {
          if (!request.signal.aborted) setFailedRoute(routeQuery);
        }
      }

      void drawRoute();
      return () => {
        request.abort();
        map.showRoute([]);
        setRouteDistance(null);
      };
    },
    [camera, routeQuery, origin, end, setRouteDistance],
  );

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
  const routeUnavailable = Boolean(routeQuery && failedRoute === routeQuery);
  return (
    <div className="relative min-h-0 flex-1">
      <NeshanMap
        apiKey={ENV.neshan.apiKey}
        center={[initialCenter.lng, initialCenter.lat]}
        zoom={17}
        showNavigation={false}
        onReady={setCamera}
        className="absolute inset-0 bg-[color-mix(in_srgb,var(--muted)_50%,var(--border))]"
        labels={labels}
      />
      <TripMapControls />
      {routeUnavailable && (
        <p
          role="status"
          className="pointer-events-none absolute inset-x-theme-sm top-16 rounded-theme-lg bg-card p-theme-xs text-center typography-body-sm"
        >
          {t("map.routeUnavailable")}
        </p>
      )}
    </div>
  );
}
