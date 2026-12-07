"use client";

import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useStore } from "zustand";
import { createTripStore } from "./trip-store";
import type { TripStore } from "./trip-store";

import type { TripPlace } from "../data/places";
import type { RideRequest } from "../data/request";
export type TripInitialState = {
  hotel: TripPlace;
  request: RideRequest | null;
};
const TripStoreContext = createContext<TripStore | null>(null);

export function TripStoreProvider({
  children,
  hotel,
  request,
}: { children: ReactNode } & TripInitialState) {
  const store = useMemo(
    () => createTripStore(hotel, request),
    [hotel, request],
  );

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
