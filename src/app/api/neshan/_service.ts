import "server-only";
import { z } from "zod";

export const coordinateParams = z.object({
  lat: z
    .string()
    .trim()
    .min(1)
    .pipe(z.coerce.number<string>().min(-90).max(90)),
  lng: z
    .string()
    .trim()
    .min(1)
    .pipe(z.coerce.number<string>().min(-180).max(180)),
});

export function fetchNeshan(
  path: "/v1/search" | "/v1/reverse" | "/v2/direction",
  params: URLSearchParams,
  apiKey: string,
  signal: AbortSignal,
) {
  const url = new URL(path, "https://api.neshan.org");
  url.search = params.toString();
  return fetch(url, {
    headers: { Accept: "application/json", "Api-Key": apiKey },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(5000)]),
  });
}
