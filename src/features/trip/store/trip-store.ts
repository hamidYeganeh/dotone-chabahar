import type { MapCamera, MapCoordinates } from "@common/NeshanMap";
import { createStore } from "zustand/vanilla";

type LocationStatus = "idle" | "locating" | "failed";

type TripState = {
  camera: MapCamera | null;
  pickup: MapCoordinates | null;
  moving: boolean;
  locationStatus: LocationStatus;
  setCamera: (camera: MapCamera | null) => void;
  setMoving: (moving: boolean) => void;
  confirmPickup: () => void;
  setLocationStatus: (status: LocationStatus) => void;
};

export function createTripStore() {
  return createStore<TripState>()(function initialize(set, get) {
    return {
      camera: null,
      pickup: null,
      moving: false,
      locationStatus: "idle",
      setCamera(camera) {
        set({
          camera,
          pickup: null,
          moving: camera?.isMoving() ?? false,
          locationStatus: "idle",
        });
      },
      setMoving(moving) {
        if (moving) set({ moving, pickup: null });
        else set({ moving });
      },
      confirmPickup() {
        const { camera, moving, locationStatus } = get();
        if (
          !camera ||
          moving ||
          camera.isMoving() ||
          locationStatus === "locating"
        )
          return;

        set({ pickup: camera.getCenter() });
      },
      setLocationStatus(locationStatus) {
        set({ locationStatus });
      },
    };
  });
}

export type TripStore = ReturnType<typeof createTripStore>;
