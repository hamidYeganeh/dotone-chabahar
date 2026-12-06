import { Button } from "@/components/kit/Button";
import { MapPin, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

export function HomeSavedTripSectionTitle() {
  const t = useTranslations("home");
  const titleText = t("saved.title");
  const addText = t("saved.add");
  return (
    <div className="flex flex-row items-center justify-between gap-theme-xs">
      <div className="flex flex-row items-center gap-theme-2xs">
        <MapPin className="size-5" />
        <h4 className="typography-body-sm font-medium text-foreground">
          {titleText}
        </h4>
      </div>

      <Button variant="ghost" color="secondary">
        <Plus />
        {addText}
      </Button>
    </div>
  );
}
