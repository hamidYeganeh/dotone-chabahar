export type TripEntryOptions = {
  hotel?: string;
  destination?: string;
  review: boolean;
  passengers: number;
  scheduledAt: number;
  paymentReturn: boolean;
  newTrip: boolean;
};

export function parseTripEntry(params: URLSearchParams): TripEntryOptions {
  return {
    hotel: params.get("hotel") ?? undefined,
    destination: params.get("destination") ?? undefined,
    review: params.get("step") === "review",
    passengers: Number(params.get("p")),
    scheduledAt: Number(params.get("at")) * 60_000,
    paymentReturn: params.has("paymentReturn"),
    newTrip: params.get("new") === "1",
  };
}
