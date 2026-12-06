import { useEffect, useRef, useState } from "react";
import type { Map as NeshanMap } from "@neshan-maps-platform/maplibre-sdk";
import type { MapCamera, NeshanMapProps } from "./NeshanMap.types";

function createCamera(map: NeshanMap): MapCamera {
  return {
    getCenter() {
      const { lng, lat } = map.getCenter();
      return { lng, lat };
    },
    isMoving: () => map.isMoving(),
    moveTo({ lng, lat }, zoom) {
      map.easeTo({ center: [lng, lat], zoom });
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
  };
}

export const useNeshanMap = ({
  apiKey,
  center: [longitude, latitude],
  zoom,
  styleUrl = "https://static.neshan.org/sdk/maplibre/styles/light.json",
  showNavigation = true,
  onReady,
  labels: { title, zoomIn, zoomOut },
}: NeshanMapProps) => {
  const key = apiKey?.trim();
  const containerRef = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    const target = containerRef.current;
    if (!key || !target) return;

    let disposed = false;
    let map: NeshanMap | undefined;
    void import("@neshan-maps-platform/maplibre-sdk")
      .then(({ default: { Map, NavigationControl } }) => {
        if (disposed) return;

        setStatus("loading");
        map = new Map({
          container: target,
          apiKey: key,
          style: styleUrl,
          center: [longitude, latitude],
          zoom,
          locale: {
            "Map.Title": title,
            "NavigationControl.ZoomIn": zoomIn,
            "NavigationControl.ZoomOut": zoomOut,
          },
        });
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
          onReady?.(createCamera(map));
        });
      })
      .catch(() => {
        if (!disposed) setStatus("error");
      });

    return () => {
      disposed = true;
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
    status: key ? status : ("unavailable" as const),
    retry,
  };
};
