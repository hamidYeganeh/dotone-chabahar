import { z } from "zod";
import { coordinateParams, fetchNeshan } from "../_service";

const searchParams = coordinateParams.extend({
  term: z.string().trim().min(2).max(200),
});

const searchItem = z.object({
  title: z.string().trim().min(1),
  address: z.string().nullish(),
  location: z.object({
    x: z.number().min(-180).max(180),
    y: z.number().min(-90).max(90),
  }),
});

const searchResponse = z.object({ items: z.array(z.unknown()) });

export async function GET(request: Request) {
  const query = searchParams.safeParse(
    Object.fromEntries(new URL(request.url).searchParams),
  );
  if (!query.success) {
    return Response.json(
      { error: "Invalid search parameters" },
      { status: 400 },
    );
  }

  const apiKey =
    process.env.NESHAN_SEARCH_KEY?.trim() ||
    process.env.NESHAN_SERVICE_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "Neshan service key is not configured" },
      { status: 503 },
    );
  }

  const { term, lat, lng } = query.data;
  const params = new URLSearchParams({
    term,
    lat: String(lat),
    lng: String(lng),
  });

  try {
    const response = await fetchNeshan(
      "/v1/search",
      params,
      apiKey,
      request.signal,
    );
    if (response.ok) {
      const { items } = searchResponse.parse(await response.json());
      const places = new Map(
        items.flatMap((item) => {
          const parsed = searchItem.safeParse(item);
          if (!parsed.success) return [];

          const {
            title,
            address,
            location: { x, y },
          } = parsed.data;
          const id = `neshan:${x}:${y}:${title}`;
          return [
            [
              id,
              {
                id,
                name: title,
                address: address ?? undefined,
                coordinates: { lng: x, lat: y },
              },
            ],
          ] as const;
        }),
      );
      return Response.json([...places.values()]);
    }
    return Response.json(
      {
        error:
          response.status === 485
            ? "Neshan denied Search access for the configured service key"
            : "Search unavailable",
        upstreamStatus: response.status,
      },
      { status: 502 },
    );
  } catch {
    // Upstream failures use the same fallback response.
  }

  return Response.json({ error: "Search unavailable" }, { status: 502 });
}
