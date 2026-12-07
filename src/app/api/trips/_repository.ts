import { randomUUID } from "node:crypto";
import { assignmentDelay, minimumWait } from "@features/trip";
import type { Driver, RideRequest, ServiceId } from "@features/trip";
import { tripDatabase } from "@lib/trip-database";

type Row = Omit<RideRequest, "driver" | "status"> & { driver: string | null };
const demoDriver: Driver = {
  name: "رضا سجادی",
  avatarUrl: "/home/demo-driver.webp",
  isDemo: true,
  rating: 4.1,
  car: "تویوتا کرولا سفید",
  plate: "۱۱۲۹۸۸ ۶۷",
};

function toRequest(row: Row): RideRequest {
  const autoAssigned =
    row.autoAssignAt !== null && Date.now() >= row.autoAssignAt;
  const driver = row.driver
    ? (JSON.parse(row.driver) as Driver)
    : autoAssigned
      ? demoDriver
      : null;
  const mapDestination = row.destination.startsWith("{");
  return {
    ...row,
    destination: mapDestination ? "map" : row.destination,
    destinationPlace: mapDestination ? JSON.parse(row.destination) : undefined,
    driver,
    status: driver ? "assigned" : "pending",
  };
}
const columns =
  "id, hotel, destination, service, createdAt, arrivalAt, autoAssignAt, driver";

export function getRide(id: string) {
  const row = tripDatabase()
    .prepare(
      `SELECT ${columns} FROM trips WHERE id=? AND cancelled=0 AND id NOT IN (SELECT id FROM finished_trips)`,
    )
    .get(id) as Row | undefined;
  return row ? toRequest(row) : null;
}
export function createRide(
  hotel: string,
  destination: string,
  service: ServiceId,
) {
  const id = randomUUID();
  const now = Date.now();
  const auto = process.env.TRIP_DISPATCH_MODE !== "manual";
  tripDatabase()
    .prepare(
      "INSERT INTO trips(id,hotel,destination,service,createdAt,arrivalAt,autoAssignAt) VALUES(?,?,?,?,?,?,?)",
    )
    .run(
      id,
      hotel,
      destination,
      service,
      now,
      now + minimumWait,
      auto ? now + assignmentDelay : null,
    );
  return getRide(id)!;
}
export function cancelRide(id: string) {
  return (
    tripDatabase()
      .prepare(
        "UPDATE trips SET cancelled=1 WHERE id=? AND cancelled=0 AND driver IS NULL AND (autoAssignAt IS NULL OR autoAssignAt>?)",
      )
      .run(id, Date.now()).changes > 0
  );
}
export function listRides(): RideRequest[] {
  const rows = tripDatabase()
    .prepare(
      `SELECT ${columns} FROM trips WHERE cancelled=0 AND id NOT IN (SELECT id FROM finished_trips) ORDER BY createdAt DESC LIMIT 100`,
    )
    .all() as Row[];
  return rows.map(toRequest);
}
export function assignRide(id: string, driver: Driver) {
  return (
    tripDatabase()
      .prepare(
        "UPDATE trips SET driver=?, autoAssignAt=NULL WHERE id=? AND cancelled=0 AND driver IS NULL AND (autoAssignAt IS NULL OR autoAssignAt>?)",
      )
      .run(JSON.stringify(driver), id, Date.now()).changes > 0
  );
}
export function finishRide(id: string) {
  if (getRide(id)?.status !== "assigned") return false;
  return (
    tripDatabase()
      .prepare(
        "INSERT OR IGNORE INTO finished_trips (id, finishedAt) VALUES (?,?)",
      )
      .run(id, Date.now()).changes > 0
  );
}

export function getRiderTrip(id: string) {
  const active = getRide(id);
  if (active) return active;
  const row = tripDatabase()
    .prepare(
      `SELECT ${columns} FROM trips WHERE id=? AND cancelled=0 AND id IN (SELECT id FROM finished_trips) AND id NOT IN (SELECT tripId FROM trip_reviews)`,
    )
    .get(id) as Row | undefined;
  if (!row) return null;
  return { ...toRequest(row), status: "completed" as const };
}

export function saveTripReview(id: string, feedback: unknown) {
  return (
    tripDatabase()
      .prepare(
        "INSERT OR IGNORE INTO trip_reviews (tripId, feedback, createdAt) SELECT id, ?, ? FROM finished_trips WHERE id=?",
      )
      .run(JSON.stringify(feedback), Date.now(), id).changes > 0
  );
}
