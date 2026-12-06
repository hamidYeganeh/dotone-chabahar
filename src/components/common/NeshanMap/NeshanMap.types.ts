export type NeshanMapProps = {
  apiKey?: string;
  center: readonly [longitude: number, latitude: number];
  zoom: number;
  styleUrl?: string;
  className?: string;
  labels: {
    title: string;
    zoomIn: string;
    zoomOut: string;
    unavailable: string;
    loading: string;
    error: string;
  };
};
