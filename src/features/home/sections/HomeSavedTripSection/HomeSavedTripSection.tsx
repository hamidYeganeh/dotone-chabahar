import { HomeSavedTripSectionCards } from "./HomeSavedTripSectionCards";
import { HomeSavedTripSectionTitle } from "./HomeSavedTripSectionTitle";

export const HomeSavedTripSection = () => {
  return (
    <section className="flex w-full flex-col gap-theme-sm">
      <HomeSavedTripSectionTitle />
      <HomeSavedTripSectionCards />
    </section>
  );
};
