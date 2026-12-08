import { mockPhone } from "@lib/mock-session";
import { assignmentDelay, minimumWait, tripEndDelay } from "./request";
import type { Driver, RideRequest } from "./request";
import type { ServiceId } from "./services";

const driver: Driver = {
  name: "حمید یگانه",
  avatarUrl: "/home/demo-driver.webp",
  isDemo: true,
  rating: 4.1,
  car: "تویوتا کرولا سفید",
  plate: "۱۱۲۹۸۸ ۶۷",
};
const prefix = "chabahar.mock.ride.";
const rideKey = (id: string) => `${prefix}${mockPhone()}.${id}`;

function pending(
  hotel: string,
  destination: string,
  service: ServiceId,
  carCount: number,
  scheduledAt: number | null,
): RideRequest {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    hotel,
    destination,
    service,
    carCount,
    createdAt: now,
    arrivalAt: scheduledAt ?? now + minimumWait,
    status: "pending",
    driver: null,
    autoAssignAt: now + assignmentDelay,
  };
}
function save(ride: RideRequest | null, key: string) {
  if (ride) localStorage.setItem(key, JSON.stringify(ride));
  else localStorage.removeItem(key);
  return ride;
}
function read(key: string): RideRequest | null {
  const stored = localStorage.getItem(key);
  if (!stored) return null;
  let ride: RideRequest | null;
  try {
    ride = JSON.parse(stored);
  } catch {
    return null;
  }
  if (!ride?.id || !Number.isFinite(ride.createdAt)) return null;
  if (
    ride.status === "pending" &&
    ride.autoAssignAt &&
    Date.now() >= ride.autoAssignAt
  )
    return {
      ...ride,
      status:
        Date.now() >= ride.autoAssignAt + tripEndDelay
          ? "completed"
          : "assigned",
      assignedAt: ride.autoAssignAt,
      driver,
    };
  if (
    ride.status === "assigned" &&
    ride.assignedAt &&
    Date.now() >= ride.assignedAt + tripEndDelay
  )
    return { ...ride, status: "completed" };
  return ride;
}

export function latestMockRide() {
  const phone = mockPhone();
  if (!phone) return null;
  let latest: RideRequest | null = null;
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(prefix + phone + ".")) continue;
    const ride = read(key);
    if (ride && (!latest || ride.createdAt > latest.createdAt)) latest = ride;
  }
  return latest;
}
export function mockRide(id: string) {
  return read(rideKey(id));
}
export function bookMockRide(
  hotel: string,
  destination: string,
  service: ServiceId,
  cars: number,
  time: number | null,
) {
  const ride = pending(hotel, destination, service, cars, time);
  return save(ride, rideKey(ride.id));
}
export function endMockRide(id: string) {
  const key = rideKey(id);
  const ride = read(key);
  if (!ride || ride.status === "completed") return ride;
  return save(ride.driver ? { ...ride, status: "completed" } : null, key);
}
export function cancelMockRide(id: string) {
  localStorage.removeItem(rideKey(id));
}
export function reviewMockRide(id: string, feedback: object) {
  localStorage.setItem("chabahar.mock.review." + id, JSON.stringify(feedback));
  localStorage.removeItem(rideKey(id));
}
export function listMockRides() {
  return Object.keys(localStorage)
    .filter((key) => key.startsWith(prefix))
    .map(read)
    .filter((ride): ride is RideRequest =>
      Boolean(ride && ride.autoAssignAt !== null),
    );
}
export function assignMockDriver(id: string, driver: Driver) {
  for (const key of Object.keys(localStorage).filter((key) =>
    key.startsWith(prefix),
  )) {
    const ride = read(key);
    if (ride?.id === id && ride.status === "pending")
      return save(
        { ...ride, driver, assignedAt: Date.now(), status: "assigned" },
        key,
      );
  }
  throw new Error("Ride unavailable");
}
