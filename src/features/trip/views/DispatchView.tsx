"use client";

import { Button } from "@kit/Button";
import { HotelQrCodes } from "../components/HotelQrCodes";
import { AssignmentForm } from "../forms/AssignmentForm";
import { findAttraction, findHotel } from "../data/places";
import type { RideRequest } from "../data/request";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export function DispatchView() {
  const { register, handleSubmit } = useForm<{ key: string }>();
  const [token, setToken] = useState("");
  const [rides, setRides] = useState<RideRequest[]>([]);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  function refresh() {
    setVersion((v) => v + 1);
  }
  function login({ key }: { key: string }) {
    setToken(key);
    refresh();
  }
  useEffect(() => {
    if (!token) return;
    const ctrl = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function load() {
      try {
        const response = await fetch("/api/admin/trips", {
          signal: ctrl.signal,
          headers: { Authorization: "Bearer " + token },
          cache: "no-store",
        });
        if (response.status === 401) {
          setToken("");
          setRides([]);
          setError("کلید مدیریت معتبر نیست.");
          return;
        }
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (ctrl.signal.aborted) return;
        setRides(data);
        setError("");
      } catch {
        if (ctrl.signal.aborted) return;
        setError("دریافت درخواست‌ها انجام نشد.");
      }
      timer = setTimeout(load, 5000);
    }
    void load();
    return () => {
      ctrl.abort();
      clearTimeout(timer);
    };
  }, [token, version]);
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
        {ride.driver ? (
          <p>
            {ride.driver.name} · {ride.driver.car} · {ride.driver.plate}
          </p>
        ) : (
          <AssignmentForm id={ride.id} token={token} onAssigned={refresh} />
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
      {!token && (
        <form onSubmit={handleSubmit(login)} className="flex gap-theme-xs">
          <input
            type="password"
            aria-label="کلید مدیریت"
            placeholder="کلید مدیریت"
            required
            {...register("key")}
            className="min-w-0 flex-1 rounded border p-2"
          />
          <Button type="submit">ورود</Button>
        </form>
      )}
      {error && <p role="alert">{error}</p>}
      <HotelQrCodes />
      {cards}
      {token && !rides.length && !error && (
        <p>درخواستی برای نمایش وجود ندارد.</p>
      )}
    </main>
  );
}
