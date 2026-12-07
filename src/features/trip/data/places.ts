import type { MapCoordinates } from "@common/NeshanMap";

export const chabaharCenter = [60.643, 25.292] as const;
export type TripPlace = {
  id: string;
  name: string;
  address: string;
  coordinates: MapCoordinates;
};

export const hotels: TripPlace[] = [
  {
    id: "lipar",
    name: "هتل لیپار",
    address: "چابهار، منطقه آزاد",
    coordinates: { lng: 60.622738, lat: 25.322435 },
  },
  {
    id: "venus",
    name: "هتل ونوس",
    address: "چابهار، ساحل خلیج",
    coordinates: { lng: 60.6263, lat: 25.3093 },
  },
];

export const attractions: TripPlace[] = [
  {
    id: "tiss",
    name: "ساحل تیس",
    address: "چابهار، جاده تیس",
    coordinates: { lng: 60.61, lat: 25.359 },
  },
  {
    id: "castle",
    name: "قلعه پرتغالی‌ها",
    address: "چابهار، روستای تیس",
    coordinates: { lng: 60.60711, lat: 25.353294 },
  },
  {
    id: "darya",
    name: "پارک ساحلی دریا بزرگ",
    address: "چابهار، بلوار اقیانوس",
    coordinates: { lng: 60.654, lat: 25.268 },
  },
  {
    id: "bazaar",
    name: "بازار سنتی چابهار",
    address: "چابهار، مرکز شهر",
    coordinates: { lng: 60.641, lat: 25.292 },
  },
];

export function findHotel(id: unknown) {
  return hotels.find((hotel) => hotel.id === id);
}
export function findAttraction(id: unknown) {
  return attractions.find((place) => place.id === id);
}
