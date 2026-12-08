"use client";
import { useEffect, useState } from "react";
import { Button } from "@kit/Button";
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
      className="flex-1"
    >
      {Object.entries({
        ride: ride.id,
        destination: ride.destination,
        cars: ride.carCount,
        service: ride.service,
      }).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <Button type="submit" disabled={paid} className="w-full">
        {paid ? "پرداخت شده" : "پرداخت"}
      </Button>
    </form>
  );
}
