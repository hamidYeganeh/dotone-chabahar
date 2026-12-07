"use client";

import { listMockRides } from "../data/mock-rides";
import { HotelQrCodes } from "../components/HotelQrCodes";
import { arrivalTime } from "../data/booking";
import { AssignmentForm } from "../forms/AssignmentForm";
import { findAttraction, findHotel } from "../data/places";
import type { RideRequest } from "../data/request";
import { useEffect, useState } from "react";

export function DispatchView() {
  const [rides, setRides] = useState<RideRequest[]>([]);
  function refresh() {
    setRides(listMockRides());
  }
  useEffect(() => {
    const initial = requestAnimationFrame(refresh);
    const timer = window.setInterval(refresh, 3000);
    return () => {
      cancelAnimationFrame(initial);
      clearInterval(timer);
    };
  }, []);
  function renderRide(ride: RideRequest) {
    return (
      <article
        key={ride.id}
        className="space-y-theme-sm rounded-theme-lg border p-theme-sm"
      >
        <h2 className="typography-body-md/Medium">
          {findHotel(ride.hotel)?.name} ←{" "}
          {ride.destinationPlace?.address ??
            findAttraction(ride.destination)?.name}
        </h2>
        <time className="typography-body-xs text-muted-foreground">
          {new Date(ride.createdAt).toLocaleString("fa-IR", {
            timeZone: "Asia/Tehran",
          })}
        </time>
        <p>
          {ride.carCount.toLocaleString("fa-IR")} خودرو · زمان رسیدن{" "}
          {arrivalTime(ride.arrivalAt)}
        </p>
        {ride.driver ? (
          <p>
            {ride.driver.name} · {ride.driver.car} · {ride.driver.plate}
          </p>
        ) : (
          <AssignmentForm id={ride.id} onAssigned={refresh} />
        )}
      </article>
    );
  }
  const cards = rides.map(renderRide);
  return (
    <main
      dir="rtl"
      className="mx-auto max-w-lg space-y-theme-md p-theme-md typography-body-sm"
    >
      <h1 className="typography-body-lg/Medium">درخواست‌های سفر</h1>
      <HotelQrCodes />
      {cards}
      {!rides.length && <p>درخواستی برای نمایش وجود ندارد.</p>}
    </main>
  );
}
