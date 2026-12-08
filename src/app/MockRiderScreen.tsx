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
} from "@features/trip";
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
    const frame = requestAnimationFrame(() => {
      setEntry({ phone: mockPhone(), hotel: pickup.id });
    });
    return () => cancelAnimationFrame(frame);
  }, [hotel, screen, router]);
  if (!entry) return null;
  if (screen === "auth") return <SignInView profile={Boolean(entry.phone)} />;
  const pickup = findHotel(entry.hotel) ?? hotels[0];
  if (screen === "home")
    return (
      <HomeView
        destinations={attractions}
        hasPickup
        trip={{
          status: "pending",
          origin: pickup,
          destination: findAttraction("city-tour"),
        }}
      />
    );
  const selected = findAttraction(destination);
  return (
    <TripView
      key={destination}
      hotel={pickup}
      initialDestination={
        selected && !("fare" in selected)
          ? findAttraction("city-tour")
          : selected
      }
    />
  );
}
