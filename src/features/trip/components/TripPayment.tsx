"use client";
import { useEffect, useState } from "react";
import { TripButton } from "./TripButton";
import type { RideRequest } from "../data/request";

export function TripPayment({ ride }: { ride: RideRequest }) {
  const key = "trip-paid:" + ride.id;
  const [paid, setPaid] = useState(() => Boolean(localStorage.getItem(key)));
  useEffect(() => {
    const refresh = () => setPaid(Boolean(localStorage.getItem(key)));
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [key]);
  return (
    <form
      action="/api/payment"
      method="post"
      onSubmit={() => sessionStorage.setItem("payment-trip", ride.id)}
      className="min-w-0"
    >
      {Object.entries({
        ride: ride.id,
        destination: ride.destination,
        cars: ride.carCount,
        service: ride.service,
      }).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <TripButton type="submit" disabled={paid}>
        {paid ? "پرداخت شده" : "پرداخت"}
      </TripButton>
    </form>
  );
}
