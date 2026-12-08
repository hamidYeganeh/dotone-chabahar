"use client";

import { useEffect } from "react";
import { readMockPickup, saveMockPickup } from "../data/mock-pickup";
import { findAttraction } from "../data/places";
import type { TripEntryOptions } from "../data/trip-entry";
import { TripView } from "./TripView";

export function TripEntryView({ entry }: { entry: TripEntryOptions }) {
  const hotel = readMockPickup(entry.hotel);
  useEffect(() => {
    saveMockPickup(hotel.id);
  }, [hotel.id]);

  const selected = findAttraction(entry.destination);
  const destination =
    selected && !("fare" in selected) ? findAttraction("city-tour") : selected;

  return (
    <TripView
      key={JSON.stringify([hotel.id, entry])}
      hotel={hotel}
      initialDestination={destination}
      entry={entry}
    />
  );
}
