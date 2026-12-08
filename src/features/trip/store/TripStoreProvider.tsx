"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useStore } from "zustand";
import { createTripStore } from "./trip-store";
import type { TripStore } from "./trip-store";

import type { TripPlace } from "../data/places";
import { latestMockRide, mockRide } from "../data/mock-rides";
import { arrivalSlots } from "../data/booking";
import type { TripEntryOptions } from "../data/trip-entry";
export type TripInitialState = {
  hotel: TripPlace;
  initialDestination?: TripPlace;
  entry: TripEntryOptions;
};
const TripStoreContext = createContext<TripStore | null>(null);

export function TripStoreProvider({
  children,
  hotel,
  initialDestination,
  entry,
}: { children: ReactNode } & TripInitialState) {
  const [store] = useState(() => {
    const store = createTripStore(hotel, initialDestination);
    const paymentRideId = entry.paymentReturn
      ? sessionStorage.getItem("payment-trip")
      : null;
    const paymentRide = paymentRideId ? mockRide(paymentRideId) : null;
    if (paymentRide) store.getState().setRequest(paymentRide);
    else if (initialDestination) {
      const { passengers, scheduledAt } = entry;
      store.setState({
        step: entry.review ? "review" : "options",
        carCount:
          Number.isInteger(passengers) && passengers > 0 && passengers <= 99999
            ? Math.ceil(passengers / 3)
            : 1,
        scheduledAt: arrivalSlots().includes(scheduledAt) ? scheduledAt : null,
      });
    } else if (!entry.newTrip) {
      const ride = latestMockRide();
      if (ride) store.getState().setRequest(ride);
    }
    return store;
  });
  useEffect(() => {
    if (entry.paymentReturn) sessionStorage.removeItem("payment-trip");
  }, [entry.paymentReturn]);
  return <TripStoreContext value={store}>{children}</TripStoreContext>;
}

export function useTripStoreApi() {
  const store = useContext(TripStoreContext);
  if (!store) throw new Error("TripStoreProvider is missing");
  return store;
}

export function useTripStore<T>(
  selector: (state: ReturnType<TripStore["getState"]>) => T,
) {
  return useStore(useTripStoreApi(), selector);
}
