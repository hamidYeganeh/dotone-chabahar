import type { MapCamera } from "@common/NeshanMap";
import { persist, createJSONStorage } from "zustand/middleware";
import { arrivalSlots } from "../data/booking";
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
  submitted: RideRequest | null,
  initialDestination?: TripPlace,
  scope = "default",
) {
  return createStore<TripState>()(
    persist(
      (set, get) => ({
        step: submitted?.status ?? (initialDestination ? "options" : "pickup"),
        carCount: submitted?.carCount ?? 1,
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
        destination:
          submitted?.destinationPlace ??
          findAttraction(submitted?.destination) ??
          initialDestination ??
          null,
        destinationPreview: null,
        service: submitted?.service ?? (initialDestination ? "economy" : null),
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
              searchOpen: false,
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
                ride.destinationPlace ??
                findAttraction(ride.destination) ??
                null,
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
      }),
      {
        name: "trip-draft:" + scope + ":" + pickup.id,
        storage: createJSONStorage(() => sessionStorage),
        skipHydration: true,
        partialize: (s) => ({
          step: s.step,
          destination: s.destination?.id,
          preview: s.destinationPreview?.id,
          carCount: s.carCount,
          scheduledAt: s.scheduledAt,
          feedback: s.feedback,
          rideId: s.submitted?.id,
        }),
        merge: (raw, current) => {
          const draft = raw as
            | {
                step: TripState["step"];
                destination?: string;
                preview?: string;
                carCount: number;
                scheduledAt: number | null;
                feedback: TripState["feedback"];
                rideId?: string;
              }
            | undefined;
          if (!draft) return current;
          if (submitted)
            return {
              ...current,
              feedback:
                draft.feedback?.rideId === submitted.id ? draft.feedback : null,
            };
          if (draft.rideId || initialDestination) return current;
          const destination = findAttraction(draft.destination) ?? null;
          const step =
            draft.step === "destination"
              ? "destination"
              : destination &&
                  (draft.step === "review" || draft.step === "options")
                ? draft.step
                : current.step;
          return {
            ...current,
            step,
            destination: destination ?? current.destination,
            destinationPreview: findAttraction(draft.preview) ?? destination,
            service: destination ? "economy" : current.service,
            carCount:
              Number.isInteger(draft.carCount) &&
              draft.carCount > 0 &&
              draft.carCount <= 99999
                ? draft.carCount
                : 1,
            scheduledAt:
              draft.scheduledAt && arrivalSlots().includes(draft.scheduledAt)
                ? draft.scheduledAt
                : null,
          };
        },
      },
    ),
  );
}
export type TripStore = ReturnType<typeof createTripStore>;
