import type { TripPlace } from "./places";
import type { ServiceId } from "./services";
export const assignmentDelay = 20_000;
export const etaInterval = 5 * 60_000;
export const minimumWait = 45 * 60_000;
export type Driver = {
  name: string;
  car: string;
  plate: string;
  avatarUrl?: string;
  isDemo?: true;
  code?: string;
  rating?: number;
};
export type RideRequest = {
  id: string;
  hotel: string;
  destination: string;
  destinationPlace?: TripPlace;
  service: ServiceId;
  createdAt: number;
  carCount: number;
  arrivalAt: number;
  status: "pending" | "assigned" | "completed";
  driver: Driver | null;
  assignedAt?: number;
  autoAssignAt: number | null;
};
