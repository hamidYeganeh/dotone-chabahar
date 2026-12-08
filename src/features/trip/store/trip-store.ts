import type { MapCamera } from "@common/NeshanMap";
import { createStore } from "zustand/vanilla";
import { findAttraction, findHotel } from "../data/places";
import type { TripPlace } from "../data/places";
import type { RideRequest } from "../data/request";
import type { ServiceId } from "../data/services";

type DraftStep = "pickup" | "destination" | "options" | "review";
type Step = DraftStep | "pending" | "assigned" | "completed";
const previousStep = {
  pickup: "pickup",
  destination: "pickup",
  options: "destination",
  review: "options",
} as const;
type TripState = {
  step: Step;
  carCount: number;
  scheduledAt: number | null;
  confirmOptions: (carCount: number, scheduledAt: number | null) => void;
  feedback: {
    rideId: string;
    tab: "strengths" | "weaknesses";
    rating: number;
    strengths: string[];
    weaknesses: string[];
    comment: string;
    tip: number;
  } | null;
  picker: boolean;
  searchOpen: boolean;
  searchText: string;
  snap: number | null;
  busy: boolean;
  pickup: TripPlace;
  destination: TripPlace | null;
  destinationPreview: TripPlace | null;
  service: ServiceId | null;
  submitted: RideRequest | null;
  camera: MapCamera | null;
  routeDistance: number | null;
  setRouteDistance: (distance: number | null) => void;
  setCamera: (camera: MapCamera | null) => void;
  setBusy: (busy: boolean) => void;
  confirmPickup: () => void;
  previewDestination: (place: TripPlace | null) => void;
  chooseDestination: (place: TripPlace) => void;
  back: () => void;
  setRequest: (ride: RideRequest | null) => void;
};
export function createTripStore(
  pickup: TripPlace,
  initialDestination?: TripPlace,
) {
  return createStore<TripState>()((set, get) => ({
    step: initialDestination ? "options" : "pickup",
    carCount: 1,
    scheduledAt: null,
    confirmOptions(carCount, scheduledAt) {
      if (get().step === "options")
        set({ carCount, scheduledAt, picker: false, step: "review" });
    },
    feedback: null,
    picker: false,
    searchOpen: false,
    searchText: "",
    snap: null,
    busy: false,
    pickup,
    destination: initialDestination ?? null,
    destinationPreview: null,
    service: initialDestination ? "economy" : null,
    submitted: null,
    camera: null,
    routeDistance: null,
    setRouteDistance: (routeDistance) => set({ routeDistance }),
    setCamera: (camera) => set({ camera }),
    setBusy: (busy) => set({ busy }),
    confirmPickup() {
      if (get().step === "pickup")
        set({
          step: "destination",
          destinationPreview: get().destination,
          searchOpen: true,
          snap: null,
        });
    },
    previewDestination(destinationPreview) {
      if (get().step === "destination") set({ destinationPreview });
    },
    chooseDestination(destination) {
      if (get().step === "destination")
        set({
          destination,
          destinationPreview: destination,
          service: get().service ?? "economy",
          step: "options",
          searchOpen: false,
          searchText: "",
          snap: null,
        });
    },
    back() {
      const { step, busy, destination } = get();
      if (
        !busy &&
        step !== "pending" &&
        step !== "assigned" &&
        step !== "completed"
      )
        set({
          step: previousStep[step],
          picker: false,
          searchOpen: previousStep[step] === "destination",
          searchText: "",
          snap: null,
          destinationPreview: destination,
        });
    },
    setRequest(ride) {
      if (ride) {
        set({
          submitted: ride,
          carCount: ride.carCount,
          pickup: findHotel(ride.hotel) ?? get().pickup,
          step: ride.status,
          destination:
            ride.destinationPlace ?? findAttraction(ride.destination) ?? null,
          service: ride.service,
        });
        return;
      }
      if (get().step === "completed") {
        set({
          submitted: null,
          step: "pickup",
          destination: null,
          destinationPreview: null,
          service: null,
        });
        return;
      }
      set({ submitted: null, step: "review" });
    },
  }));
}
export type TripStore = ReturnType<typeof createTripStore>;
