import { useTranslations } from "next-intl";
import { TripModeCard } from "../../components/TripModeCard";

export function HomeTripModesSection() {
  const t = useTranslations("home.modes");

  const labelText = t("label");
  return (
    <section aria-label={labelText}>
      <TripModeCard />
    </section>
  );
}
