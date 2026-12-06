import pinStyles from "./MapPin.module.css";
import { useEffect, useRef, useState } from "react";
import type {
  Map as StreetMap,
  MapOptions,
  Marker as StreetMarker,
} from "maplibre-gl";
import type { MapCamera, NeshanMapProps } from "./NeshanMap.types";

function createCamera(
  map: StreetMap,
  Marker: typeof StreetMarker,
  labels: string[],
): MapCamera {
  let markers: StreetMarker[] = [];
  let locationMarker: StreetMarker | undefined;
  const line = document.createElement("div");
  line.className =
    "pointer-events-none absolute top-0 left-0 h-0.5 origin-left bg-linear-to-r from-primary to-secondary";
  map.getCanvasContainer().appendChild(line);
  let drawRoute: (() => void) | undefined;
  return {
    getCenter() {
      const { lng, lat } = map.getCenter();
      return { lng, lat };
    },
    isMoving: () => map.isMoving(),
    moveTo({ lng, lat }, zoom) {
      map.easeTo({ center: [lng, lat], zoom });
    },
    showCurrentLocation(coordinates, label) {
      if (!locationMarker) {
        const dot = document.createElement("div");
        dot.className = pinStyles.currentLocation;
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
    showJourney(pickup, destination, preview) {
      markers.forEach((marker) => marker.remove());
      markers = [pickup, destination].flatMap((coordinates, index) => {
        if (!coordinates) return [];
        const pin = document.createElement("div");
        pin.className = pinStyles.pin;
        pin.dataset.stop = index === 0 ? "pickup" : "destination";
        const label = document.createElement("span");
        label.textContent = labels[index];
        pin.appendChild(label);
        return [
          new Marker({ element: pin, anchor: "bottom" })
            .setLngLat(coordinates)
            .addTo(map),
        ];
      });
      if (drawRoute) map.off("render", drawRoute);
      line.hidden = true;
      if (preview && pickup && destination) {
        drawRoute = () => {
          const from = map.project(pickup);
          const to = map.project(destination);
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          line.style.width = `${Math.hypot(dx, dy)}px`;
          line.style.transform = `translate(${from.x}px, ${from.y}px) rotate(${Math.atan2(dy, dx)}rad)`;
        };
        line.hidden = false;
        drawRoute();
        map.on("render", drawRoute);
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
          { padding: 60, maxZoom: 16 },
        );
      }
    },
  };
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
    const observer = new ResizeObserver(() => map?.resize());
    observer.observe(target);
    async function initialize() {
      const { Map, Marker, NavigationControl } = await import("maplibre-gl");
      if (disposed || !target) return;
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
      if (key) {
        const { Map: NeshanMap } =
          await import("@neshan-maps-platform/maplibre-sdk");
        if (disposed) return;
        map = new NeshanMap({ ...options, apiKey: key, style: styleUrl });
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
        setStatus("ready");
        onReady?.(createCamera(map, Marker, [origin, destination]));
      });
    }
    void initialize().catch(() => {
      if (!disposed) setStatus("error");
    });

    return () => {
      disposed = true;
      observer.disconnect();
      onReady?.(null);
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
