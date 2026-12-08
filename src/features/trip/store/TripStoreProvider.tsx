"use client";

import { createContext, useContext, useLayoutEffect, useState } from "react";
import type { ReactNode } from "react";
import { useStore } from "zustand";
import { createTripStore } from "./trip-store";
import type { TripStore } from "./trip-store";

import type { TripPlace } from "../data/places";
import { mockRide } from "../data/mock-rides";
import { arrivalSlots } from "../data/booking";
export type TripInitialState = {
  hotel: TripPlace;
  initialDestination?: TripPlace;
};
const TripStoreContext = createContext<TripStore | null>(null);

export function TripStoreProvider({
  children,
  hotel,
  initialDestination,
}: { children: ReactNode } & TripInitialState) {
  const [store] = useState(() => createTripStore(hotel, initialDestination));
  useLayoutEffect(() => {
    const url = new URL(location.href);
    const q = url.searchParams;
    if (initialDestination && q.has("destination")) {
      const at = Number(q.get("at")) * 60000;
      const passengers = Number(q.get("p"));
      store.setState({
        step: q.get("step") === "review" ? "review" : "options",
        carCount:
          passengers > 0 && passengers <= 99999 ? Math.ceil(passengers / 3) : 1,
        scheduledAt: arrivalSlots().includes(at) ? at : null,
      });
    }
    if (q.has("paymentReturn")) {
      const id = sessionStorage.getItem("payment-trip");
      const ride = id && mockRide(id);
      if (ride) store.getState().setRequest(ride);
      sessionStorage.removeItem("payment-trip");
    }
    for (const key of [
      "paymentReturn",
      "destination",
      "step",
      "p",
      "at",
      "time",
      "search",
      "snap",
      "fb",
      "stars",
      "tab",
      "pos",
      "neg",
      "tip",
      "note",
    ])
      url.searchParams.delete(key);
    if (location.href !== url.href) history.replaceState(null, "", url);
  }, [store, initialDestination]);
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
