import { z } from "zod";

export function profileSchema(messages: {
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: string;
}) {
  const name = (message: string) =>
    z.string().trim().min(1, message).max(80, message);
  return z.object({
    firstName: name(messages.firstName),
    lastName: name(messages.lastName),
    birthDate: z.union(
      [
        z.literal(""),
        z.iso
          .date()
          .refine(
            (value) =>
              value >= "1900-01-01" &&
              value <= new Date().toISOString().slice(0, 10),
          ),
      ],
      { error: messages.birthDate },
    ),
    gender: z.enum(["male", "female"], { error: messages.gender }),
  });
}
