import { z } from "zod";

type ProfileMessages = {
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: string;
};

export function localDateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export function profileSchema(messages: Partial<ProfileMessages> = {}) {
  const name = (message?: string) =>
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
              value >= "1900-01-01" && value <= localDateKey(new Date()),
          ),
      ],
      { error: messages.birthDate },
    ),
    gender: z.enum(["male", "female"], { error: messages.gender }),
  });
}

export type RiderProfile = z.output<ReturnType<typeof profileSchema>>;
