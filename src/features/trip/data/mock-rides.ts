import { mockPhone } from "@lib/mock-session";
import { assignmentDelay, minimumWait } from "./request";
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
const riderKey = () => prefix + mockPhone();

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
function save(ride: RideRequest | null, key = riderKey()) {
  localStorage.setItem(key, JSON.stringify(ride));
  return ride;
}
function read(key: string): RideRequest | null {
  const ride: RideRequest | null = JSON.parse(
    localStorage.getItem(key) ?? "null",
  );
  if (
    ride?.status === "pending" &&
    ride.autoAssignAt &&
    Date.now() >= ride.autoAssignAt
  )
    return save(
      {
        ...ride,
        status:
          Date.now() >= ride.autoAssignAt + 60000 ? "completed" : "assigned",
        assignedAt: ride.autoAssignAt,
        driver,
      },
      key,
    );
  if (
    ride?.status === "assigned" &&
    ride.assignedAt &&
    Date.now() >= ride.assignedAt + 60000
  )
    return save({ ...ride, status: "completed" }, key);
  return ride;
}
export function mockRide() {
  return read(riderKey());
}
export function seedPendingMockRide(hotel: string) {
  if (mockRide()) return;
  save({
    ...pending(hotel, "city-tour", "economy", 1, null),
    autoAssignAt: null,
  });
}
export function bookMockRide(
  hotel: string,
  destination: string,
  service: ServiceId,
  cars: number,
  time: number | null,
) {
  return (
    read(riderKey()) ?? save(pending(hotel, destination, service, cars, time))
  );
}
export function endMockRide(id: string) {
  const ride = read(riderKey());
  if (!ride || ride.id !== id || ride.status === "completed") return ride;
  return save(ride.driver ? { ...ride, status: "completed" } : null);
}
export function reviewMockRide(id: string, feedback: object) {
  localStorage.setItem("chabahar.mock.review." + id, JSON.stringify(feedback));
  if (read(riderKey())?.id === id) save(null);
}
export function listMockRides() {
  return Object.keys(localStorage)
    .filter((key) => key.startsWith(prefix))
    .map(read)
    .filter((ride): ride is RideRequest => Boolean(ride));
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
