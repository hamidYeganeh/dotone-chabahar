import { useCallback, useEffect, useState } from "react";
import { mockRide, bookMockRide, endMockRide } from "../data/mock-rides";
import { tripEndDelay } from "../data/request";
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
  useEffect(() => {
    if (ride?.status !== "pending") return;
    const refresh = () => {
      const latest = mockRide(ride.id);
      if (latest?.status !== "pending") setRequest(latest);
    };
    const timer = window.setInterval(refresh, 1000);
    window.addEventListener("storage", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("storage", refresh);
    };
  }, [ride?.id, ride?.status, setRequest]);

  const changeRequest = useCallback(async () => {
    if (store.getState().busy) return;
    setBusy(true);
    setError("");
    try {
      if (ride) setRequest(endMockRide(ride.id));
      else if (destination && service)
        setRequest(
          bookMockRide(
            hotel,
            destination.id,
            service,
            store.getState().carCount,
            store.getState().scheduledAt,
          ),
        );
    } catch {
      setError("تغییر وضعیت درخواست انجام نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }, [store, setBusy, ride, hotel, destination, service, setRequest]);

  useEffect(() => {
    if (ride?.status !== "assigned") return;
    const timer = setTimeout(
      () => void changeRequest(),
      Math.max(
        0,
        (ride.assignedAt ?? ride.createdAt) + tripEndDelay - Date.now(),
      ),
    );
    return () => clearTimeout(timer);
  }, [ride?.status, ride?.assignedAt, ride?.createdAt, changeRequest]);

  return { ride, busy, error, changeRequest };
}
