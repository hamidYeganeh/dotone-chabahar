import type { z } from "zod";
import type { codeSchema } from "./AuthSignInOtpForm.schema";
export type CodeValues = z.infer<ReturnType<typeof codeSchema>>;

export type AuthSignInOtpFormProps = {
  phone: string;
  deadline: number;
  verified: boolean;
  onVerify: (code: string) => Promise<string | undefined>;
  onEdit: () => void;
  onResend: () => void;
};
