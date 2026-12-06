import type { Map } from "@neshan-maps-platform/maplibre-sdk";
import { createStore } from "zustand/vanilla";

type Pickup = { lng: number; lat: number; label: string };
type LocationStatus = "idle" | "locating" | "failed";

type TripState = {
  map: Map | null;
  pickup: Pickup | null;
  locationStatus: LocationStatus;
  setMap: (map: Map | null) => void;
  setPickup: (pickup: Pickup | null) => void;
  setLocationStatus: (status: LocationStatus) => void;
};

export function createTripStore() {
  return createStore<TripState>()(function initialize(set) {
    return {
      map: null,
      pickup: null,
      locationStatus: "idle",
      setMap(map) {
        set({ map, locationStatus: "idle" });
      },
      setPickup(pickup) {
        set({ pickup });
      },
      setLocationStatus(locationStatus) {
        set({ locationStatus });
      },
    };
  });
}

export type TripStore = ReturnType<typeof createTripStore>;
