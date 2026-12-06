import { Button } from "@/components/kit/Button";
import { MapPin, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

export const HomeSavedTripSectionTitle = () => {
  const t = useTranslations("home");
  return (
    <div className="flex flex-row items-center justify-between gap-theme-xs">
      <div className="flex flex-row items-center gap-theme-2xs">
        <MapPin className="size-5" />
        <h4 className="typography-body-sm font-medium text-foreground">
          {t("saved.title")}
        </h4>
      </div>

      <Button variant="ghost" color="secondary">
        <Plus />
        {t("saved.add")}
      </Button>
    </div>
  );
};
