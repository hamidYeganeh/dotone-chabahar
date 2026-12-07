import { findAttraction, findHotel, serviceIds } from "@features/trip";
import { cookies } from "next/headers";
import { z } from "zod";
import {
  createRide,
  cancelRide,
  finishRide,
  getRiderTrip,
  saveTripReview,
} from "./_repository";

const input = z.object({
  hotel: z.string(),
  destination: z.string(),
  service: z.enum(serviceIds),
  mapDestination: z
    .object({
      id: z.literal("map"),
      name: z.string().min(1).max(100),
      address: z.string().min(1).max(500),
      coordinates: z.object({
        lat: z.number().min(-90).max(90),
        lng: z.number().min(-180).max(180),
      }),
    })
    .optional(),
});
export async function POST(request: Request) {
  const parsed = input.safeParse(await request.json().catch(() => null));
  if (
    !parsed.success ||
    !findHotel(parsed.data.hotel) ||
    !(parsed.data.destination === "map"
      ? parsed.data.mapDestination
      : findAttraction(parsed.data.destination))
  )
    return Response.json({ error: "Invalid stops" }, { status: 400 });
  const { hotel, destination, service } = parsed.data;
  const jar = await cookies();
  const name = "trip-" + hotel;
  const current = getRiderTrip(jar.get(name)?.value ?? "");
  if (current) return Response.json(current);
  const ride = createRide(
    hotel,
    destination === "map"
      ? JSON.stringify(parsed.data.mapDestination)
      : destination,
    service,
  );
  jar.set(name, ride.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: new URL(request.url).protocol === "https:",
    path: "/",
    maxAge: 86400,
  });
  return Response.json(ride, { status: 201 });
}
async function currentRide(request: Request) {
  const hotel = findHotel(new URL(request.url).searchParams.get("hotel"));
  const id = hotel && (await cookies()).get("trip-" + hotel.id)?.value;
  return id ? getRiderTrip(id) : null;
}
export async function GET(request: Request) {
  return Response.json(await currentRide(request), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
export async function DELETE(request: Request) {
  const ride = await currentRide(request);
  if (ride && (ride.status === "completed" || !cancelRide(ride.id)))
    return Response.json(ride, { status: 409 });
  if (ride) (await cookies()).delete("trip-" + ride.hotel);
  return new Response(null, { status: 204 });
}
export async function PATCH(request: Request) {
  const ride = await currentRide(request);
  if (!ride || ride.status === "pending")
    return Response.json({ error: "Ride must be assigned" }, { status: 409 });
  if (ride.status === "assigned") finishRide(ride.id);
  const completed = getRiderTrip(ride.id);
  return completed?.status === "completed"
    ? Response.json(completed)
    : Response.json({ error: "Ride unavailable" }, { status: 409 });
}

const review = z.object({
  rating: z.number().int().min(1).max(5),
  strengths: z.array(z.string().min(1).max(50)).max(8),
  weaknesses: z.array(z.string().min(1).max(50)).max(8),
  comment: z.string().trim().max(1000),
  suggestedTip: z.number().int().min(0).max(1000000),
});

export async function PUT(request: Request) {
  const body = review.safeParse(await request.json().catch(() => null));
  if (!body.success)
    return Response.json({ error: "Invalid feedback" }, { status: 400 });
  const hotel = findHotel(new URL(request.url).searchParams.get("hotel"));
  const jar = await cookies();
  const id = hotel && jar.get("trip-" + hotel.id)?.value;
  if (!hotel || !id || !saveTripReview(id, body.data))
    return Response.json(
      { error: "A completed trip is required" },
      { status: 409 },
    );
  jar.delete("trip-" + hotel.id);
  return new Response(null, { status: 204 });
}
