export type MapCoordinates = { lng: number; lat: number };

export type MapCamera = {
  getCenter: () => MapCoordinates;
  isMoving: () => boolean;
  moveTo: (coordinates: MapCoordinates, zoom: number) => void;
  subscribeToMovement: (onChange: (moving: boolean) => void) => () => void;
  zoomIn: () => void;
  zoomOut: () => void;
};

export type NeshanMapProps = {
  apiKey?: string;
  center: readonly [longitude: number, latitude: number];
  zoom: number;
  styleUrl?: string;
  className?: string;
  showNavigation?: boolean;
  onReady?: (camera: MapCamera | null) => void;
  labels: {
    title: string;
    zoomIn: string;
    zoomOut: string;
    unavailable: string;
    loading: string;
    error: string;
    retry: string;
  };
};
