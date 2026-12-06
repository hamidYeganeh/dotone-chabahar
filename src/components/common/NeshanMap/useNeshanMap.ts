import { useEffect, useRef, useState } from "react";
import type { Map as NeshanMap } from "@neshan-maps-platform/maplibre-sdk";
import type { NeshanMapProps } from "./NeshanMap.types";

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
        map.once("load", () => {
          if (disposed || !map) return;
          setStatus("ready");
          onReady?.(map);
        });
        if (showNavigation) {
          map.addControl(
            new NavigationControl({ showCompass: false }),
            "top-left",
          );
        }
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

  return { containerRef, status: key ? status : ("unavailable" as const) };
};
