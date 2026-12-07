import { HomeHeader } from "../sections/HomeHeader";
import { HomeTripModesSection } from "../sections/HomeTripModeSection";
import { HomeBannerSection } from "../sections/HomeBannerSection";
import {
  HomeActiveTripSection,
  type ActiveTrip,
} from "../sections/HomeActiveTripSection";
import { HomeQuickDestinationsSection } from "../sections/HomeQuickDestinationsSection";

export function HomeView({
  trip,
  destinations,
  hasPickup,
}: {
  trip: ActiveTrip | null;
  destinations: {
    id: string;
    name: string;
    address: string;
    image: string;
    fare: number;
  }[];
  hasPickup: boolean;
}) {
  return (
    <div className="w-full pb-theme-lg">
      <HomeHeader />
      <div className="grid gap-theme-lg px-theme-md">
        <HomeTripModesSection />
        <HomeBannerSection />
        <HomeActiveTripSection trip={trip} />
        <HomeQuickDestinationsSection
          destinations={destinations}
          hasPickup={hasPickup}
        />
      </div>
    </div>
  );
}
