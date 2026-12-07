import type { MapCamera } from "@common/NeshanMap";
import { createStore } from "zustand/vanilla";
import { findAttraction } from "../data/places";
import type { TripPlace } from "../data/places";
import type { RideRequest } from "../data/request";
import type { ServiceId } from "../data/services";

type DraftStep = "pickup" | "destination" | "review";
type Step = DraftStep | "pending" | "assigned" | "completed";
const previousStep = {
  pickup: "pickup",
  destination: "pickup",
  review: "destination",
} as const;
type TripState = {
  step: Step;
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
  submitted: RideRequest | null,
) {
  return createStore<TripState>()((set, get) => ({
    step: submitted?.status ?? "pickup",
    busy: false,
    pickup,
    destination:
      submitted?.destinationPlace ??
      findAttraction(submitted?.destination) ??
      null,
    destinationPreview: null,
    service: submitted?.service ?? null,
    submitted,
    camera: null,
    routeDistance: null,
    setRouteDistance: (routeDistance) => set({ routeDistance }),
    setCamera: (camera) => set({ camera }),
    setBusy: (busy) => set({ busy }),
    confirmPickup() {
      if (get().step === "pickup")
        set({ step: "destination", destinationPreview: get().destination });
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
          step: "review",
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
        set({ step: previousStep[step], destinationPreview: destination });
    },
    setRequest(ride) {
      if (ride) {
        set({
          submitted: ride,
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
