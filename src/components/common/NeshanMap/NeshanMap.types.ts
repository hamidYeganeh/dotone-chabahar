export type MapCoordinates = { lng: number; lat: number };
export type MapVehicle = {
  id: string;
  position: [number, number];
  bearing: number;
  assigned?: boolean;
};

export type MapCamera = {
  getCenter: () => MapCoordinates;
  isMoving: () => boolean;
  moveTo: (coordinates: MapCoordinates, zoom: number) => void;
  showCurrentLocation: (coordinates: MapCoordinates, label: string) => void;
  subscribeToMovement: (onChange: (moving: boolean) => void) => () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  showJourney: (
    pickup: MapCoordinates | null,
    destination: MapCoordinates | null,
    preview: boolean,
    onDrop?: (coordinates: MapCoordinates) => void,
  ) => void;
  showRoute: (coordinates: [number, number][]) => void;
  showVehicles: (vehicles: MapVehicle[]) => void;
};

export type NeshanMapProps = {
  center: readonly [longitude: number, latitude: number];
  zoom: number;
  className?: string;
  showNavigation?: boolean;
  onReady?: (camera: MapCamera | null) => void;
  labels: {
    title: string;
    origin: string;
    destination: string;
    zoomIn: string;
    zoomOut: string;
    unavailable: string;
    loading: string;
    error: string;
    retry: string;
  };
};
