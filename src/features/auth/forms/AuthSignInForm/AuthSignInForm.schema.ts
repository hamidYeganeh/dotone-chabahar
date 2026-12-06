import { z } from "zod";
export function phoneSchema(invalidPhone: string) {
  return z.object({ phone: z.string().regex(/^09\d{9}$/, invalidPhone) });
}
