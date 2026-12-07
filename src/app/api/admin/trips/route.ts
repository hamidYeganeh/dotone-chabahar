import { timingSafeEqual, createHash } from "node:crypto";
import { z } from "zod";
import { listRides, assignRide } from "../../trips/_repository";

function authorized(request: Request) {
  const key = process.env.TRIP_ADMIN_KEY;
  if (!key) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(
    digest(request.headers.get("authorization") ?? ""),
    digest("Bearer " + key),
  );
}
const denied = () => Response.json({ error: "Unauthorized" }, { status: 401 });
export function GET(request: Request) {
  if (!authorized(request)) return denied();
  return Response.json(listRides(), {
    headers: { "Cache-Control": "no-store" },
  });
}
const field = z.string().trim().min(1).max(100);
const assignment = z.object({
  id: z.uuid(),
  driver: z.object({
    name: field,
    car: field,
    plate: field,
    avatarUrl: z
      .literal("")
      .or(z.url({ protocol: /^https$/ }).max(2048))
      .optional(),
    code: z.literal("").or(field).optional(),
    rating: z.number().min(0).max(5).optional(),
  }),
});
export async function PATCH(request: Request) {
  if (!authorized(request)) return denied();
  const data = assignment.safeParse(await request.json().catch(() => null));
  if (!data.success)
    return Response.json({ error: "Invalid assignment" }, { status: 400 });
  return new Response(null, {
    status: assignRide(data.data.id, data.data.driver) ? 204 : 409,
  });
}
