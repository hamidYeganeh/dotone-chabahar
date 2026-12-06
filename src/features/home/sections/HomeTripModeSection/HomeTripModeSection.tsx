import { useTranslations } from "next-intl";
import { TripModeCard } from "../../components/TripModeCard";

export const HomeTripModesSection = () => {
  const t = useTranslations("home.modes");

  return (
    <section aria-label={t("label")}>
      <TripModeCard />
    </section>
  );
};
