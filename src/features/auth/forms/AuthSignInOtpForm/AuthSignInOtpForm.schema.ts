import { z } from "zod";
export function codeSchema(incompleteCode: string) {
  return z.object({ code: z.string().regex(/^\d{6}$/, incompleteCode) });
}
