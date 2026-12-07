import { useCallback, useEffect, useState } from "react";
import type { RideRequest } from "../data/request";
import { useTripStore, useTripStoreApi } from "../store/TripStoreProvider";

export function useRideRequest() {
  const hotel = useTripStore((state) => state.pickup.id);
  const destination = useTripStore((state) => state.destination);
  const ride = useTripStore((state) => state.submitted);
  const setRequest = useTripStore((state) => state.setRequest);
  const store = useTripStoreApi();
  const busy = useTripStore((state) => state.busy);
  const setBusy = useTripStore((state) => state.setBusy);
  const [error, setError] = useState("");
  const service = useTripStore((state) => state.service);
  const url = "/api/trips?hotel=" + encodeURIComponent(hotel);
  useEffect(() => {
    if (ride?.status !== "pending") return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function refresh() {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw new Error();
        const current: RideRequest | null = await response.json();
        if (controller.signal.aborted) return;
        setRequest(current);
        setError("");
        if (current?.status !== "pending") return;
      } catch {
        if (controller.signal.aborted) return;
        setError("دریافت وضعیت سفر انجام نشد. در حال تلاش دوباره…");
      }
      timer = setTimeout(refresh, 3000);
    }
    const delay =
      ride.autoAssignAt === null
        ? 3000
        : Math.max(0, ride.autoAssignAt - Date.now());
    timer = setTimeout(refresh, delay);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [ride?.status, ride?.autoAssignAt, setRequest, url]);

  const changeRequest = useCallback(async () => {
    if (store.getState().busy) return;
    setBusy(true);
    setError("");
    try {
      const response = ride
        ? await fetch(url, { method: ride.driver ? "PATCH" : "DELETE" })
        : await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              hotel,
              destination: destination?.id,
              mapDestination:
                destination?.id === "map" ? destination : undefined,
              service,
            }),
          });
      if (response.status === 409 && !ride?.driver) {
        setRequest(await response.json());
        return;
      }
      if (!response.ok) throw new Error();
      setRequest(response.status === 204 ? null : await response.json());
    } catch {
      setError("تغییر وضعیت درخواست انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }, [store, setBusy, ride, url, hotel, destination, service, setRequest]);

  useEffect(() => {
    if (ride?.status !== "assigned") return;
    const timer = setTimeout(() => void changeRequest(), 60_000);
    return () => clearTimeout(timer);
  }, [ride?.status, changeRequest]);

  return { ride, busy, error, changeRequest };
}
