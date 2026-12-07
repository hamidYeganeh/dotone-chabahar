export const serviceIds = ["economy", "comfort"] as const;
export type ServiceId = (typeof serviceIds)[number];
export const services = {
  economy: {
    name: "به‌صرفه",
    seats: 4,
    fare: 1533000,
    image: "/home/trip-sedan.webp",
  },
  comfort: { name: "راحت", seats: 4, fare: 1833000, image: "/home/sedan.webp" },
} satisfies Record<
  ServiceId,
  { name: string; seats: number; fare: number; image: string }
>;
export function formatFare(service: ServiceId) {
  return services[service].fare.toLocaleString("fa-IR");
}
