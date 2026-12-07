import { useEffect, useRef, useState } from "react";
import type {
  GeoJSONSource,
  Map as StreetMap,
  MapOptions,
  Marker as StreetMarker,
  MapMouseEvent,
} from "maplibre-gl";
import { mapPinStyles } from "./NeshanMap.styles";
import type { MapCamera, NeshanMapProps } from "./NeshanMap.types";

function createCamera(
  map: StreetMap,
  Marker: typeof StreetMarker,
  labels: string[],
) {
  const routeId = "trip-road-route";
  let disposed = false;
  let selectPoint: ((event: MapMouseEvent) => void) | undefined;
  let markers: StreetMarker[] = [];
  let locationMarker: StreetMarker | undefined;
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
      map.easeTo({ center: [lng, lat], zoom, padding: 0 });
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
          { padding: 48, maxZoom: 18 },
        );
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
        { padding: 48, maxZoom: 18 },
      );
    },
  };

  function dispose() {
    disposed = true;
    if (selectPoint) map.off("click", selectPoint);
    markers.forEach((marker) => marker.remove());
    locationMarker?.remove();
  }

  return { camera, dispose };
}

export const useNeshanMap = ({
  apiKey,
  center: [longitude, latitude],
  zoom,
  styleUrl = "https://static.neshan.org/sdk/maplibre/styles/light.json",
  showNavigation = true,
  onReady,
  labels: { title, zoomIn, zoomOut, origin, destination },
}: NeshanMapProps) => {
  const key = apiKey?.trim();
  const containerRef = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    let disposed = false;
    let map: StreetMap | undefined;
    let disposeCamera: (() => void) | undefined;
    // The sheet can resize every frame during a drag. Commit the WebGL
    // resize once the visible map has settled.
    let resizeTimer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => map?.resize(), 100);
    });
    observer.observe(target);
    async function initialize(container: HTMLDivElement) {
      // Markers and controls must use the same MapLibre build as the map.
      const { Map, Marker, NavigationControl } = key
        ? (await import("@neshan-maps-platform/maplibre-sdk")).default
        : await import("maplibre-gl");
      if (disposed) return;
      const options: MapOptions = {
        container,
        center: [longitude, latitude],
        zoom,
        locale: {
          "Map.Title": title,
          "NavigationControl.ZoomIn": zoomIn,
          "NavigationControl.ZoomOut": zoomOut,
        },
      };
      if (key) {
        const neshanOptions = { ...options, apiKey: key, style: styleUrl };
        map = new Map(neshanOptions);
      } else {
        map = new Map({
          ...options,
          style: {
            version: 8,
            sources: {
              streets: {
                type: "raster",
                tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
                tileSize: 256,
                maxzoom: 19,
                attribution:
                  '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
              },
            },
            layers: [
              {
                id: "streets",
                type: "raster",
                source: "streets",
                paint: { "raster-saturation": -0.65, "raster-contrast": -0.12 },
              },
            ],
          },
        });
      }
      map.on("error", () => {
        if (disposed) return;
        setStatus((current) => (current === "ready" ? current : "error"));
      });
      if (showNavigation) {
        map.addControl(
          new NavigationControl({ showCompass: false }),
          "top-left",
        );
      }
      map.once("load", () => {
        if (disposed || !map) return;
        const { camera, dispose } = createCamera(map, Marker, [
          origin,
          destination,
        ]);
        disposeCamera = dispose;
        setStatus("ready");
        onReady?.(camera);
      });
    }
    void initialize(target).catch(() => {
      if (!disposed) setStatus("error");
    });

    return () => {
      disposed = true;
      observer.disconnect();
      clearTimeout(resizeTimer);
      onReady?.(null);
      disposeCamera?.();
      map?.remove();
    };
  }, [
    attempt,
    key,
    longitude,
    latitude,
    zoom,
    styleUrl,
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
    setAttempt((current) => current + 1);
  }

  return {
    containerRef,
    status,
    retry,
  };
};
