"use client";
import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { attractions, findAttraction, findHotel, hotels } from "@features/trip";
const SignInView = dynamic(() =>
  import("@features/auth").then((m) => m.SignInView),
);
const HomeView = dynamic(() =>
  import("@features/home").then((m) => m.HomeView),
);
const TripView = dynamic(() =>
  import("@features/trip").then((m) => m.TripView),
);
import { hasMockProfile, mockPhone } from "@lib/mock-session";

export function MockRiderScreen({
  screen,
  hotel,
  destination,
}: {
  screen: "home" | "trip" | "auth" | "profile";
  hotel?: string;
  destination?: string;
}) {
  const router = useRouter();
  const [entry, setEntry] = useState<{
    hotel: string;
  } | null>(null);
  useLayoutEffect(() => {
    const pickup =
      findHotel(hotel) ??
      findHotel(sessionStorage.getItem("chabahar.mock.hotel")) ??
      hotels[0];
    sessionStorage.setItem("chabahar.mock.hotel", pickup.id);
    const registered = hasMockProfile();
    if ((screen === "auth" || screen === "profile") && registered) {
      router.replace("/");
      return;
    }
    const required = mockPhone() ? "profile" : "auth";
    if (!registered && screen !== required) {
      router.replace(
        required === "profile" ? "/auth/profile" : "/auth/sign-in",
      );
      return;
    }
    const frame = requestAnimationFrame(() => setEntry({ hotel: pickup.id }));
    return () => cancelAnimationFrame(frame);
  }, [hotel, screen, router]);
  if (!entry) return null;
  if (screen === "auth" || screen === "profile")
    return <SignInView profile={screen === "profile"} />;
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
