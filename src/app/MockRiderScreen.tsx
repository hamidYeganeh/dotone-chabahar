"use client";
import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SignInView } from "@features/auth";
import { HomeView } from "@features/home";
import {
  TripView,
  attractions,
  findAttraction,
  findHotel,
  hotels,
  mockRide,
  seedPendingMockRide,
} from "@features/trip";
import type { RideRequest } from "@features/trip";
import { hasMockProfile, mockPhone } from "@lib/mock-session";

export function MockRiderScreen({
  screen,
  hotel,
  destination,
}: {
  screen: "home" | "trip" | "auth";
  hotel?: string;
  destination?: string;
}) {
  const router = useRouter();
  const [entry, setEntry] = useState<{
    phone: string | null;
    hotel: string;
    ride: RideRequest | null;
  } | null>(null);
  useLayoutEffect(() => {
    const pickup =
      findHotel(hotel) ??
      findHotel(sessionStorage.getItem("chabahar.mock.hotel")) ??
      hotels[0];
    sessionStorage.setItem("chabahar.mock.hotel", pickup.id);
    const registered = hasMockProfile();
    if (screen === "auth" && registered) {
      router.replace("/");
      return;
    }
    if (screen !== "auth" && !registered) {
      router.replace("/auth/sign-in");
      return;
    }
    if (screen === "home" && registered) seedPendingMockRide(pickup.id);
    function load() {
      setEntry({
        phone: mockPhone(),
        hotel: pickup.id,
        ride: registered ? mockRide() : null,
      });
    }
    load();
    if (screen === "home") {
      const timer = window.setInterval(load, 3000);
      window.addEventListener("storage", load);
      return () => {
        clearInterval(timer);
        window.removeEventListener("storage", load);
      };
    }
  }, [hotel, screen, router]);
  if (!entry) return null;
  if (screen === "auth") return <SignInView profile={Boolean(entry.phone)} />;
  const ride = entry.ride;
  const pickup = findHotel(ride?.hotel ?? entry.hotel) ?? hotels[0];
  if (screen === "home")
    return (
      <HomeView
        destinations={attractions}
        hasPickup
        trip={
          ride
            ? {
                status: ride.status,
                origin: pickup,
                destination: findAttraction(ride.destination),
              }
            : null
        }
      />
    );
  const selected = findAttraction(destination);
  return (
    <TripView
      scope={entry.phone!}
      hotel={pickup}
      request={ride}
      initialDestination={
        selected && !("fare" in selected)
          ? findAttraction("city-tour")
          : selected
      }
    />
  );
}
