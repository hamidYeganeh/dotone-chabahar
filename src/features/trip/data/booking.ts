import { z } from "zod";

const halfHour = 30 * 60_000;
const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" });
const clock = new Intl.DateTimeFormat("fa-IR", {
  timeZone: "Asia/Tehran",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
export const arrivalTime = (time: number) => clock.format(time);
export function arrivalSlots(now = Date.now()) {
  const slots: number[] = [];
  const today = day.format(now);
  for (
    let time = Math.ceil((now + 2 * halfHour) / halfHour) * halfHour;
    day.format(time) === today;
    time += halfHour
  ) {
    slots.push(time);
  }
  return slots;
}
export function bookingSchema(message: string) {
  return z.object({
    carCount: z.number().int(message).min(1, message).max(99999, message),
    scheduledAt: z
      .number()
      .nullable()
      .refine(
        (value) => value === null || arrivalSlots().includes(value),
        message,
      ),
  });
}
