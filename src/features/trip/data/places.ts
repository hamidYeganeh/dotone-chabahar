import type { MapCoordinates } from "@common/NeshanMap";

export type TripPlace = {
  id: string;
  name: string;
  address?: string;
  coordinates: MapCoordinates;
};

type SearchPlace = TripPlace & { entrances?: TripPlace[] };

export const tripPlaces: SearchPlace[] = [
  {
    id: "tabiat",
    name: "پل طبیعت",
    address: "تهران، منطقه ۳، بزرگراه شهید حقانی",
    coordinates: { lng: 51.4205, lat: 35.7547 },
    entrances: [
      {
        id: "tabiat-water-fire",
        name: "درب بوستان آب و آتش",
        coordinates: { lng: 51.4188, lat: 35.7543 },
      },
      {
        id: "tabiat-taleghani",
        name: "درب بوستان طالقانی",
        coordinates: { lng: 51.4224, lat: 35.7551 },
      },
    ],
  },
  {
    id: "tabiat-parking",
    name: "پارکینگ عمومی طبیعت",
    address: "تهران، محدودهٔ پل طبیعت، بوستان آب و آتش",
    coordinates: { lng: 51.4171, lat: 35.7556 },
    entrances: [
      {
        id: "tabiat-parking-west",
        name: "ورودی پارکینگ",
        coordinates: { lng: 51.4169, lat: 35.7556 },
      },
      {
        id: "tabiat-parking-park",
        name: "درب بوستان",
        coordinates: { lng: 51.4173, lat: 35.7555 },
      },
    ],
  },
  {
    id: "jahan-koodak",
    name: "چهارراه جهان کودک",
    address: "تهران، ونک، بلوار نلسون ماندلا",
    coordinates: { lng: 51.4135, lat: 35.7585 },
  },
  {
    id: "tiss",
    name: "ساحل تیس",
    address: "چابهار، جادهٔ تیس",
    coordinates: { lng: 60.61, lat: 25.359 },
    entrances: [
      {
        id: "tiss-main",
        name: "ورودی اصلی",
        coordinates: { lng: 60.611, lat: 25.359 },
      },
      {
        id: "tiss-parking",
        name: "پارکینگ ساحل",
        coordinates: { lng: 60.612, lat: 25.36 },
      },
    ],
  },
  {
    id: "darya",
    name: "پارک ساحلی دریا بزرگ",
    address: "چابهار، بلوار اقیانوس",
    coordinates: { lng: 60.654, lat: 25.268 },
  },
  {
    id: "lipar",
    name: "مجتمع تجاری لیپار",
    address: "چابهار، منطقهٔ آزاد",
    coordinates: { lng: 60.611, lat: 25.317 },
  },
  {
    id: "beheshti",
    name: "اسکلهٔ شهید بهشتی",
    address: "چابهار، بلوار شهید بهشتی",
    coordinates: { lng: 60.623, lat: 25.303 },
  },
  {
    id: "bazaar",
    name: "بازار سنتی چابهار",
    address: "چابهار، مرکز شهر",
    coordinates: { lng: 60.641, lat: 25.292 },
  },
];

function normalize(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replace(/[\s‌]+/g, " ");
}

export function searchTripPlaces(query: string) {
  const words = normalize(query).split(" ").filter(Boolean);
  return tripPlaces.filter((place) => {
    const searchable = normalize(
      [
        place.name,
        place.address,
        ...(place.entrances?.map((entry) => entry.name) ?? []),
      ].join(" "),
    );
    return words.every((word) => searchable.includes(word));
  });
}
