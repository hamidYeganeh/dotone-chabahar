import type { z } from "zod";
import type { phoneSchema } from "./AuthSignInForm.schema";
export type PhoneValues = z.infer<ReturnType<typeof phoneSchema>>;

export type AuthSignInFormProps = {
  phone: string;
  onRequest: (phone: string) => Promise<string | undefined>;
};
