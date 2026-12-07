import { z } from "zod";
import { coordinateParams, fetchNeshan } from "../_service";

const routeResponse = z.object({
  routes: z.array(
    z.object({
      legs: z
        .array(
          z.object({ distance: z.object({ value: z.number().nonnegative() }) }),
        )
        .optional(),
      overview_polyline: z.object({ points: z.string().min(1) }),
    }),
  ),
});

function decodeRoute(points: string) {
  let index = 0;
  let latitude = 0;
  let longitude = 0;
  const coordinates: [number, number][] = [];

  function readDelta() {
    let value = 0;
    for (let shift = 0; shift <= 30; shift += 5) {
      const byte = points.charCodeAt(index++) - 63;
      if (!Number.isFinite(byte) || byte < 0 || byte > 63) break;
      value |= (byte & 31) << shift;
      if (byte < 32) return value & 1 ? ~(value >>> 1) : value >>> 1;
    }
    throw new Error("Invalid route geometry");
  }

  while (index < points.length) {
    latitude += readDelta();
    longitude += readDelta();
    if (Math.abs(latitude) > 9_000_000 || Math.abs(longitude) > 18_000_000) {
      throw new Error("Invalid route coordinates");
    }
    coordinates.push([longitude / 100_000, latitude / 100_000]);
  }
  if (coordinates.length < 2) throw new Error("Incomplete route geometry");
  return coordinates;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const origin = coordinateParams.safeParse({
    lat: params.get("originLat"),
    lng: params.get("originLng"),
  });
  const destination = coordinateParams.safeParse({
    lat: params.get("destinationLat"),
    lng: params.get("destinationLng"),
  });
  if (!origin.success || !destination.success) {
    return Response.json({ error: "Invalid route endpoints" }, { status: 400 });
  }

  const apiKey =
    process.env.NESHAN_DIRECTIONS_KEY?.trim() ||
    process.env.NESHAN_SERVICE_KEY?.trim();
  if (!apiKey)
    return Response.json(
      { error: "Neshan directions key is not configured" },
      { status: 503 },
    );

  const query = new URLSearchParams({
    origin: `${origin.data.lat},${origin.data.lng}`,
    destination: `${destination.data.lat},${destination.data.lng}`,
  });
  try {
    const response = await fetchNeshan(
      "/v2/direction",
      query,
      apiKey,
      request.signal,
    );
    if (!response.ok) {
      return Response.json(
        { error: "Route unavailable", upstreamStatus: response.status },
        { status: 502 },
      );
    }
    const { routes } = routeResponse.parse(await response.json());
    if (routes[0])
      return Response.json({
        coordinates: decodeRoute(routes[0].overview_polyline.points),
        distance:
          routes[0].legs?.reduce(
            (total, leg) => total + leg.distance.value,
            0,
          ) ?? null,
      });
  } catch {
    // Keep the stop markers visible when directions are unavailable.
  }
  return Response.json({ error: "Route unavailable" }, { status: 502 });
}
