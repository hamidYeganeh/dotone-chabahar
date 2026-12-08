import { findHotel, hotels } from "./places";

const pickupKey = "chabahar.mock.hotel";

export function readMockPickup(hotel?: string) {
  return (
    findHotel(hotel) ??
    findHotel(sessionStorage.getItem(pickupKey)) ??
    hotels[0]
  );
}

export function saveMockPickup(hotel: string) {
  sessionStorage.setItem(pickupKey, hotel);
}
