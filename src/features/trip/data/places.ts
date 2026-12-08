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
    coordinates: { lng: 60.622431, lat: 25.322492 },
  },
  {
    id: "venus",
    name: "هتل ونوس",
    address: "چابهار، ساحل خلیج",
    coordinates: { lng: 60.626318, lat: 25.309328 },
  },
];

const legacyAttractions: TripPlace[] = [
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

export const attractions = [
  {
    id: "gwatar",
    name: "شرق چابهار تا گواتر",
    address:
      "۱۱۰ کیلومتر · ۷ ساعت · ساحل کمب، دریاچه صورتی، کوه‌های مریخی، اسکله و دماغه بریس، جنگل‌های حرا",
    coordinates: { lng: 61.501719, lat: 25.165065 },
    fare: 8500000,
    image: "/home/chabahar-coast.webp",
  },
  {
    id: "pozm",
    name: "غرب چابهار تا کنارک و پزم",
    address:
      "۸۰ کیلومتر · ۵ ساعت · اسکله کنارک، بازار تاناکورا، اسکله پزم، چشم اقیانوس، ساحل گردنه‌ای",
    coordinates: { lng: 60.316879, lat: 25.357999 },
    fare: 7500000,
    image: "/home/destinations/tiss.webp",
  },
  {
    id: "city-tour",
    name: "گشت شهر چابهار",
    address:
      "۵ ساعت · دریا بزرگ و کوچک، قلعه پرتغالی‌ها، روستای تیس، بازار سنتی و دکه بازار",
    coordinates: { lng: 60.640799, lat: 25.292026 },
    fare: 5000000,
    image: "/home/destinations/bazaar.webp",
  },
  {
    id: "konarak-airport",
    name: "فرودگاه کنارک",
    address: "۴۰ کیلومتر · ۴۵ دقیقه · یک‌طرفه",
    coordinates: { lng: 60.381254, lat: 25.437731 },
    fare: 1500000,
    image: "/home/journey.webp",
  },
] satisfies (TripPlace & { fare: number; image: string })[];

export function routeFare(id: string | undefined, cars = 1) {
  const route = attractions.find((place) => place.id === id);
  return route && (route.fare * cars).toLocaleString("fa-IR");
}

export function findHotel(id: unknown) {
  return hotels.find((hotel) => hotel.id === id);
}
export function findAttraction(id: unknown) {
  return (
    attractions.find((place) => place.id === id) ??
    legacyAttractions.find((place) => place.id === id)
  );
}
