"use client";

import { createContext, useContext, useMemo, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useStore } from "zustand";
import { createTripStore } from "./trip-store";
import type { TripStore } from "./trip-store";

import type { TripPlace } from "../data/places";
import type { RideRequest } from "../data/request";
import { groups } from "../data/feedback";
import { arrivalSlots } from "../data/booking";
export type TripInitialState = {
  scope: string;
  hotel: TripPlace;
  request: RideRequest | null;
  initialDestination?: TripPlace;
};
const TripStoreContext = createContext<TripStore | null>(null);

export function TripStoreProvider({
  children,
  hotel,
  request,
  initialDestination,
  scope,
}: { children: ReactNode } & TripInitialState) {
  const store = useMemo(
    () => createTripStore(hotel, request, initialDestination, scope),
    [hotel, request, initialDestination, scope],
  );
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const url = new URL(location.href);
    void Promise.resolve(store.persist?.rehydrate()).finally(() => {
      const state = store.getState();
      const q = url.searchParams;
      if (request && q.get("fb") === request.id && !state.feedback) {
        const selected = (tab: keyof typeof groups, key: string) =>
          groups[tab].filter((_, i) => Number(q.get(key)) & (1 << i));
        store.setState({
          feedback: {
            rideId: request.id,
            tab: q.get("tab") === "w" ? "weaknesses" : "strengths",
            rating: Math.max(0, Math.min(5, Number(q.get("stars")) || 0)),
            strengths: selected("strengths", "pos"),
            weaknesses: selected("weaknesses", "neg"),
            tip: Math.min(100, Math.max(0, Number(q.get("tip")) || 0)) * 10000,
            comment: (q.get("note") ?? "").slice(0, 1000),
          },
        });
      }
      if (!request && initialDestination) {
        const at = Number(q.get("at")) * 60000;
        const passengers = Number(q.get("p"));
        store.setState({
          step: q.get("step") === "review" ? "review" : "options",
          carCount:
            passengers > 0 && passengers <= 99999
              ? Math.ceil(passengers / 3)
              : 1,
          scheduledAt: arrivalSlots().includes(at) ? at : null,
        });
      }
      // Save the resolved shortcut before removing its one-time entry parameter.
      store.setState({ destination: state.destination });
      setReady(true);
      for (const key of [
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
    });
  }, [store, request, initialDestination]);
  if (!ready) return null;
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
