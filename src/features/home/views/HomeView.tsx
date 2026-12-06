import { HomeHeader } from "../sections/HomeHeader";
import { HomeTripModesSection } from "../sections/HomeTripModeSection";
import { HomeBannerSection } from "../sections/HomeBannerSection";
import { HomeSavedTripSection } from "../sections/HomeSavedTripSection";

export function HomeView() {
  return (
    <div className="w-full pb-theme-lg">
      <HomeHeader />
      <div className="grid gap-theme-lg px-theme-md">
        <HomeTripModesSection />
        <HomeBannerSection />
        <HomeSavedTripSection />
      </div>
    </div>
  );
}
