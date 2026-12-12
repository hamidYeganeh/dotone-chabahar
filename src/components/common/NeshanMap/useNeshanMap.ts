import { ENV } from "@lib/env";
import { useEffect, useRef, useState } from "react";
import type {
  GeoJSONSource,
  Map as StreetMap,
  MapOptions,
  Marker as StreetMarker,
  MapMouseEvent,
  MapSourceDataEvent,
} from "maplibre-gl";
import { mapPinStyles } from "./NeshanMap.styles";
import type { MapCamera, NeshanMapProps } from "./NeshanMap.types";

const loadTimeouts = [8000, 16000, 30000];

function createCamera(
  map: StreetMap,
  Marker: typeof StreetMarker,
  labels: string[],
) {
  const padding = () => ({
    top: 24,
    left: 32,
    right: 32,
    bottom: Math.round(map.getContainer().clientHeight * 0.62),
  });
  const routeId = "trip-road-route";
  let disposed = false;
  let selectPoint: ((event: MapMouseEvent) => void) | undefined;
  let markers: StreetMarker[] = [];
  let locationMarker: StreetMarker | undefined;
  const vehicles = new Map<string, StreetMarker>();
  const emptyRoute = { type: "FeatureCollection", features: [] } as const;
  map.addSource(routeId, {
    type: "geojson",
    lineMetrics: true,
    data: { ...emptyRoute, features: [] },
  });
  map.addLayer({
    id: routeId,
    source: routeId,
    type: "line",
    layout: { "line-cap": "round", "line-join": "round" },
    paint: {
      "line-gradient": [
        "interpolate",
        ["linear"],
        ["line-progress"],
        0,
        "#145d9b",
        0.5,
        "#168ab5",
        1,
        "#00afad",
      ],
      "line-width": 5,
    },
  });

  const camera: MapCamera = {
    getCenter() {
      const { lng, lat } = map.getCenter();
      return { lng, lat };
    },
    isMoving: () => map.isMoving(),
    moveTo({ lng, lat }, zoom) {
      map.resize();
      map.easeTo({
        center: [lng, lat],
        zoom,
        padding: {
          ...padding(),
          bottom: Math.round(map.getContainer().clientHeight * 0.4),
        },
      });
    },
    showCurrentLocation(coordinates, label) {
      if (!locationMarker) {
        const dot = document.createElement("div");
        dot.className = mapPinStyles.currentLocation;
        dot.setAttribute("role", "img");
        dot.setAttribute("aria-label", label);
        locationMarker = new Marker({ element: dot });
      }
      locationMarker.setLngLat(coordinates).addTo(map);
    },
    subscribeToMovement(onChange) {
      const start = () => onChange(true);
      const end = () => onChange(false);
      map.on("movestart", start);
      map.on("moveend", end);

      return () => {
        map.off("movestart", start);
        map.off("moveend", end);
      };
    },
    zoomIn: () => map.zoomIn(),
    zoomOut: () => map.zoomOut(),
    showJourney(pickup, destination, preview, onDrop) {
      if (selectPoint) map.off("click", selectPoint);
      selectPoint = onDrop
        ? ({ lngLat }) => onDrop({ lng: lngLat.lng, lat: lngLat.lat })
        : undefined;
      if (selectPoint) map.on("click", selectPoint);
      markers.forEach((marker) => marker.remove());
      markers = [pickup, destination].flatMap((coordinates, index) => {
        if (!coordinates) return [];
        const pin = document.createElement("div");
        pin.className = mapPinStyles.pin;
        pin.style.zIndex = "3";
        pin.dataset.stop = index === 0 ? "pickup" : "destination";
        const label = document.createElement("span");
        label.textContent = labels[index];
        pin.appendChild(label);
        const marker = new Marker({
          element: pin,
          anchor: "bottom",
          draggable: index === 1 && Boolean(onDrop),
        })
          .setLngLat(coordinates)
          .addTo(map);
        if (index === 1 && onDrop) {
          pin.style.cursor = "grab";
          pin.style.pointerEvents = "auto";
          marker.on("dragend", () => {
            const { lat, lng } = marker.getLngLat();
            onDrop({ lat, lng });
          });
        }
        return [marker];
      });
      if (preview && pickup && destination) {
        map.fitBounds(
          [
            [
              Math.min(pickup.lng, destination.lng),
              Math.min(pickup.lat, destination.lat),
            ],
            [
              Math.max(pickup.lng, destination.lng),
              Math.max(pickup.lat, destination.lat),
            ],
          ],
          { padding: padding(), maxZoom: 18 },
        );
      }
    },
    showVehicles(next) {
      if (disposed) return;
      const active = new Set(next.map(({ id }) => id));
      for (const [id, marker] of vehicles) {
        if (active.has(id)) continue;
        marker.remove();
        vehicles.delete(id);
      }
      for (const { id, position, bearing, assigned } of next) {
        let marker = vehicles.get(id);
        if (!marker) {
          const element = document.createElement("div");
          element.className = assigned
            ? "pointer-events-none size-9"
            : "pointer-events-none size-6 opacity-80";
          element.style.backgroundImage = "url('/home/track-car.webp')";
          element.style.backgroundSize = "contain";
          element.style.backgroundPosition = "center";
          element.style.backgroundRepeat = "no-repeat";
          element.style.zIndex = assigned ? "2" : "1";
          element.setAttribute(
            "aria-label",
            assigned ? "خودروی سفر شما" : "خودروی نمایشی",
          );
          element.setAttribute("role", "img");
          marker = new Marker({
            element,
            rotationAlignment: "map",
            subpixelPositioning: true,
          });
          marker.setLngLat(position).addTo(map);
          vehicles.set(id, marker);
        }
        marker.setLngLat(position).setRotation(bearing);
      }
    },
    showRoute(coordinates) {
      if (disposed) return;
      const source = map.getSource<GeoJSONSource>(routeId);
      if (!source) return;
      if (coordinates.length < 2) {
        void source.setData({ ...emptyRoute, features: [] });
        return;
      }

      void source.setData({
        type: "Feature",
        properties: {},
        geometry: { type: "LineString", coordinates },
      });

      const [first, ...rest] = coordinates;
      let [west, south] = first;
      let [east, north] = first;
      for (const [lng, lat] of rest) {
        west = Math.min(west, lng);
        east = Math.max(east, lng);
        south = Math.min(south, lat);
        north = Math.max(north, lat);
      }
      map.fitBounds(
        [
          [west, south],
          [east, north],
        ],
        { padding: padding(), maxZoom: 18 },
      );
    },
  };

  function dispose() {
    disposed = true;
    if (selectPoint) map.off("click", selectPoint);
    markers.forEach((marker) => marker.remove());
    locationMarker?.remove();
    for (const marker of vehicles.values()) marker.remove();
    vehicles.clear();
  }

  return { camera, dispose };
}

export const useNeshanMap = ({
  center: [longitude, latitude],
  zoom,
  showNavigation = true,
  onReady,
  labels: { title, zoomIn, zoomOut, origin, destination },
}: NeshanMapProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState({ index: 0 });
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    const options: MapOptions = {
      container: target,
      center: [longitude, latitude],
      zoom,
      locale: {
        "Map.Title": title,
        "NavigationControl.ZoomIn": zoomIn,
        "NavigationControl.ZoomOut": zoomOut,
      },
    };
    let map: StreetMap | undefined;
    let disposed = false;
    let ready = false;
    let timeout: ReturnType<typeof setTimeout>;
    function recover() {
      if (disposed || ready) return;
      clearTimeout(timeout);
      if (navigator.onLine && attempt.index + 1 < loadTimeouts.length) {
        setAttempt({ index: attempt.index + 1 });
      } else {
        setStatus("error");
      }
    }
    function reconnect() {
      if (!disposed && !ready) retry();
    }
    window.addEventListener("online", reconnect);
    timeout = setTimeout(recover, loadTimeouts[attempt.index]);
    let disposeCamera: (() => void) | undefined;
    let resizeTimer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => map?.resize(), 100);
    });
    observer.observe(target);

    async function initialize() {
      const apiKey = ENV.neshan.apiKey;
      if (!apiKey) throw new Error("Missing Neshan map key");
      const { default: sdk } =
        await import("@neshan-maps-platform/maplibre-sdk");
      if (disposed) return;

      const nextMap = new sdk.Map({
        ...options,
        apiKey,
        style: ENV.neshan.styleUrl,
        logoPosition: "top-right",
        copyRightPosition: "top-right",
      });
      map = nextMap;
      if (showNavigation) {
        nextMap.addControl(
          new sdk.NavigationControl({ showCompass: false }),
          "top-left",
        );
      }

      // POI and traffic tiles can arrive before the streets.
      function onSourceData(event: MapSourceDataEvent) {
        if (event.source?.type !== "vector" || !event.coord) return;
        if (nextMap.getSource("composite") && event.sourceId !== "composite")
          return;
        nextMap.off("sourcedata", onSourceData);
        nextMap.once("render", () => {
          if (disposed) return;
          const { camera, dispose } = createCamera(nextMap, sdk.Marker, [
            origin,
            destination,
          ]);
          disposeCamera = dispose;
          ready = true;
          clearTimeout(timeout);
          setStatus("ready");
          onReady?.(camera);
        });
      }
      nextMap.on("sourcedata", onSourceData);
    }
    void initialize().catch(() => {
      if (disposed) return;
      clearTimeout(timeout);
      if (!ENV.neshan.apiKey) setStatus("error");
      else timeout = setTimeout(recover, 500 * (attempt.index + 1));
    });

    return () => {
      disposed = true;
      window.removeEventListener("online", reconnect);
      clearTimeout(timeout);
      observer.disconnect();
      clearTimeout(resizeTimer);
      onReady?.(null);
      disposeCamera?.();
      map?.remove();
    };
  }, [
    attempt,
    longitude,
    latitude,
    zoom,
    origin,
    destination,
    title,
    zoomIn,
    zoomOut,
    showNavigation,
    onReady,
  ]);

  function retry() {
    setStatus("loading");
    setAttempt({ index: 0 });
  }

  return {
    containerRef,
    status,
    retry,
  };
};
