"use client";

import { HomeView } from "@features/home";
import {
  attractions,
  findAttraction,
  findHotel,
  latestMockRide,
  saveMockPickup,
} from "@features/trip";
import { useEffect, useState } from "react";

export function HomeRiderContent({ hotel }: { hotel?: string }) {
  const [ride, setRide] = useState(latestMockRide);
  useEffect(() => {
    if (hotel) saveMockPickup(hotel);
  }, [hotel]);

  useEffect(() => {
    const refresh = () => setRide(latestMockRide());
    const timer = window.setInterval(refresh, 3000);
    window.addEventListener("storage", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const origin = findHotel(ride?.hotel);
  return (
    <HomeView
      destinations={attractions}
      hasPickup
      trip={
        ride && origin
          ? {
              status: ride.status,
              origin,
              destination:
                ride.destinationPlace ?? findAttraction(ride.destination),
            }
          : null
      }
    />
  );
}
