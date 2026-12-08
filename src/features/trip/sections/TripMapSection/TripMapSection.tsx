import { NeshanMap } from "@common/NeshanMap";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { useTripStore, useTripStoreApi } from "../../store/TripStoreProvider";
import { TripMapControls } from "./TripMapControls";

import routes from "@lib/chabahar-road-routes.json";
import { tripStartDelay } from "../../data/request";
import { useTripVehicles } from "./useTripVehicles";

function toRoad({ meters, points }: { meters: number; points: number[][] }) {
  return {
    meters,
    points: points.map(([lng, lat]): [number, number] => [lng, lat]),
  };
}

const roads = Object.fromEntries(
  Object.entries(routes).map(([hotel, entries]) => [
    hotel,
    Object.fromEntries(
      Object.entries(entries).map(([id, road]) => [id, toRoad(road)]),
    ),
  ]),
);

const districtRoads = Object.values(roads).flatMap((group) =>
  Object.values(group),
);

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
  const ride = useTripStore((state) => state.submitted);
  const assignedAt =
    ride?.status === "assigned"
      ? (ride.assignedAt ?? ride.createdAt)
      : undefined;
  const [startedRide, setStartedRide] = useState<number>();
  const pickupRoads = roads[pickup.id] ?? roads.lipar;
  const journey = destination ? pickupRoads[destination.id] : undefined;
  const approach = pickupRoads.approach.points;
  const approaching = assignedAt !== undefined && startedRide !== assignedAt;
  const displayedRoute = approaching ? approach : journey?.points;

  useEffect(() => {
    if (assignedAt === undefined) return;
    const timer = setTimeout(
      () => setStartedRide(assignedAt),
      Math.max(0, assignedAt + tripStartDelay - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [assignedAt]);

  useTripVehicles(
    camera,
    approach,
    districtRoads,
    journey?.points,
    assignedAt,
    step !== "completed",
  );
  const preview = step === "destination" ? destinationPreview : null;
  const mapDestination = showRoute ? destination : preview;

  useEffect(() => {
    camera?.showJourney(
      pickup.coordinates,
      mapDestination?.coordinates ?? null,
      showRoute,
    );
    if (!showRoute)
      camera?.moveTo(preview?.coordinates ?? pickup.coordinates, 16);
  }, [camera, mapDestination, pickup, preview, showRoute]);

  useEffect(() => {
    if (!camera || !showRoute) return;
    if (displayedRoute) camera.showRoute(displayedRoute);
    setRouteDistance(journey?.meters ?? null);
    return () => {
      camera.showRoute([]);
      setRouteDistance(null);
    };
  }, [camera, showRoute, displayedRoute, journey, setRouteDistance]);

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
    <div className="absolute inset-0">
      <NeshanMap
        center={[initialCenter.lng, initialCenter.lat]}
        zoom={16}
        showNavigation={false}
        onReady={setCamera}
        className="absolute inset-0 bg-[color-mix(in_srgb,var(--muted)_50%,var(--border))]"
        labels={labels}
      />
      <TripMapControls />
    </div>
  );
}
