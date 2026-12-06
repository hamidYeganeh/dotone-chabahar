import type { Map } from "@neshan-maps-platform/maplibre-sdk";

export type NeshanMapProps = {
  apiKey?: string;
  center: readonly [longitude: number, latitude: number];
  zoom: number;
  styleUrl?: string;
  className?: string;
  showNavigation?: boolean;
  onReady?: (map: Map | null) => void;
  labels: {
    title: string;
    zoomIn: string;
    zoomOut: string;
    unavailable: string;
    loading: string;
    error: string;
  };
};
