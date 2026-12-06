import { HomeSavedTripSectionCards } from "./HomeSavedTripSectionCards";
import { HomeSavedTripSectionTitle } from "./HomeSavedTripSectionTitle";

export function HomeSavedTripSection() {
  return (
    <section className="flex w-full flex-col gap-theme-sm">
      <HomeSavedTripSectionTitle />
      <HomeSavedTripSectionCards />
    </section>
  );
}
