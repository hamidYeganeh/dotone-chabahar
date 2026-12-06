import { SavedTripCard } from "../../components/SavedTripCard";

export const HomeSavedTripSectionCards = () => {
  return (
    <div className="flex flex-col gap-theme-md">
      <SavedTripCard />
      <SavedTripCard />
      <SavedTripCard />
      <SavedTripCard />
    </div>
  );
};
