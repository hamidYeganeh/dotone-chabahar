import type { MapCamera } from "@common/NeshanMap";
import { createStore } from "zustand/vanilla";
import type { TripPlace } from "../data/places";

export type TripStep = "pickup" | "destination" | "ride";
export type Ride = "economy" | "comfort";
export type SavedKind = "home" | "work" | "favorite";
export type RideDetails = { discount?: string };
type LocationStatus = "idle" | "locating" | "failed";

type TripState = {
  step: TripStep;
  direction: number;
  pickup: TripPlace | null;
  destination: TripPlace | null;
  ride: Ride | null;
  submitted: RideDetails | null;
  saved: Partial<Record<SavedKind, TripPlace>>;
  recent: TripPlace[];
  camera: MapCamera | null;
  moving: boolean;
  locationStatus: LocationStatus;
  setCamera: (camera: MapCamera | null) => void;
  setMoving: (moving: boolean) => void;
  setLocationStatus: (status: LocationStatus) => void;
  savePlace: (kind: SavedKind, place: TripPlace) => void;
  confirmPlace: (step: "pickup" | "destination", place: TripPlace) => void;
  back: () => void;
  selectRide: (ride: Ride) => void;
  submit: (details: RideDetails) => void;
};

export function createTripStore() {
  return createStore<TripState>()((set, get) => ({
    step: "pickup",
    direction: 1,
    pickup: null,
    destination: null,
    ride: null,
    submitted: null,
    recent: [],
    saved: {},
    camera: null,
    moving: false,
    locationStatus: "idle",
    setCamera: (camera) =>
      set({
        camera,
        moving: camera?.isMoving() ?? false,
        locationStatus: "idle",
      }),
    setMoving: (moving) => set({ moving }),
    setLocationStatus: (locationStatus) => set({ locationStatus }),
    savePlace: (kind, place) =>
      set((state) => ({ saved: { ...state.saved, [kind]: place } })),
    confirmPlace(step, place) {
      const state = get();
      if (state.step !== step) return;
      const recent = [
        place,
        ...state.recent.filter((item) => item.id !== place.id),
      ].slice(0, 6);
      if (step === "pickup") {
        set({
          pickup: place,
          step: "destination",
          recent,
          direction: 1,
          submitted: null,
        });
      } else if (state.pickup) {
        set({
          destination: place,
          step: "ride",
          recent,
          direction: 1,
          submitted: null,
        });
      }
    },
    back() {
      const { step } = get();
      if (step === "ride")
        set({ step: "destination", direction: -1, submitted: null });
      if (step === "destination")
        set({ step: "pickup", direction: -1, submitted: null });
    },
    selectRide: (ride) => set({ ride, submitted: null }),
    submit({ discount }) {
      const { step, pickup, destination, ride } = get();
      if (step === "ride" && pickup && destination && ride)
        set({
          submitted: {
            discount: discount?.trim() || undefined,
          },
        });
    },
  }));
}

export type TripStore = ReturnType<typeof createTripStore>;
