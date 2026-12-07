import { z } from "zod";
import { coordinateParams, fetchNeshan } from "../_service";

const addressResponse = z.object({
  address: z.string().nullish(),
  formatted_address: z.string().nullish(),
});

export async function GET(request: Request) {
  const query = coordinateParams.safeParse(
    Object.fromEntries(new URL(request.url).searchParams),
  );
  if (!query.success) {
    return Response.json({ error: "Invalid coordinates" }, { status: 400 });
  }

  const apiKey = process.env.NESHAN_SERVICE_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "Neshan service key is not configured" },
      { status: 503 },
    );
  }

  const { lat, lng } = query.data;
  const params = new URLSearchParams({ lat: String(lat), lng: String(lng) });

  try {
    const response = await fetchNeshan(
      "/v1/reverse",
      params,
      apiKey,
      request.signal,
    );
    if (response.ok) {
      const result = addressResponse.parse(await response.json());
      const address =
        result.formatted_address?.trim() || result.address?.trim();
      if (address) return Response.json({ address });
    }
  } catch {
    // The selected coordinates remain usable without a street address.
  }

  return Response.json({ error: "Address unavailable" }, { status: 502 });
}
