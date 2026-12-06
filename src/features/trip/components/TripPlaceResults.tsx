import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@kit/Accordion";
import { Button } from "@kit/Button";
import { Check, Clock3, MapPin } from "lucide-react";
import { LngLat } from "maplibre-gl";
import { useFormatter, useTranslations } from "next-intl";
import type { TripPlace } from "../data/places";

type Result = TripPlace & { entrances?: TripPlace[] };

export function TripPlaceResults({
  places,
  center,
  query,
  selectedId,
  recent,
  onSelect,
}: {
  places: Result[];
  center?: TripPlace["coordinates"];
  query: string;
  selectedId?: string;
  recent: boolean;
  onSelect: (place: TripPlace) => void;
}) {
  const t = useTranslations("trip.flow");
  const format = useFormatter();
  if (!places.length)
    return (
      <p className="py-theme-md text-sm text-muted-foreground">
        {t("noResults")}
      </p>
    );

  return (
    <Accordion
      key={places[0]?.id}
      defaultValue={[places[0]?.id]}
      className="flex flex-col gap-theme-xs overflow-visible rounded-none border-0"
    >
      {places.map((place) => {
        const Icon = recent ? Clock3 : MapPin;
        const match = query.trim();
        const start = match ? place.name.indexOf(match) : -1;
        const km =
          center &&
          LngLat.convert(center).distanceTo(LngLat.convert(place.coordinates)) /
            1000;
        const label = (
          <>
            <span className="flex min-w-10 shrink-0 flex-col items-center gap-theme-2xs">
              <Icon aria-hidden="true" className="size-4" />
              {km !== undefined && (
                <small
                  dir="auto"
                  className="typography-body-xs text-muted-foreground"
                >
                  {format.number(km, {
                    maximumFractionDigits: 1,
                    style: "unit",
                    unit: "kilometer",
                  })}
                </small>
              )}
            </span>
            <span className="flex min-w-0 flex-1 flex-col items-start text-start">
              <span className="typography-body-sm/Medium">
                {start < 0 ? (
                  place.name
                ) : (
                  <>
                    {place.name.slice(0, start)}
                    <mark className="bg-transparent text-accent-foreground">
                      {place.name.slice(start, start + match.length)}
                    </mark>
                    {place.name.slice(start + match.length)}
                  </>
                )}
              </span>
              {place.address && (
                <span className="text-xs font-normal text-muted-foreground">
                  {place.address}
                </span>
              )}
            </span>
          </>
        );
        return place.entrances?.length ? (
          <AccordionItem
            key={place.id}
            value={place.id}
            className="rounded-theme-lg border border-border bg-muted/50 px-theme-xs"
          >
            <AccordionTrigger className="items-center gap-theme-sm px-theme-sm py-theme-sm text-sm hover:no-underline">
              {label}
            </AccordionTrigger>
            <div className="flex flex-wrap gap-theme-2xs px-theme-xs pb-theme-xs in-data-open:hidden">
              {place.entrances.map((entrance) => (
                <span
                  key={entrance.id}
                  className="rounded-theme-md border border-border bg-muted px-theme-xs py-theme-2xs typography-body-xs"
                >
                  {entrance.name}
                </span>
              ))}
            </div>
            <AccordionContent>
              <div className="flex flex-col gap-theme-2xs">
                <Button
                  type="button"
                  variant="outlined"
                  color="neutral"
                  shape="rounded"
                  className="justify-start bg-muted aria-pressed:border-secondary aria-pressed:bg-secondary/10"
                  size="sm"
                  aria-pressed={selectedId === place.id}
                  onClick={() => onSelect(place)}
                >
                  {t("selectPlace")}
                </Button>
                {place.entrances.map((entrance) => (
                  <Button
                    key={entrance.id}
                    type="button"
                    variant="outlined"
                    color="neutral"
                    shape="rounded"
                    className="justify-between bg-muted aria-pressed:border-secondary aria-pressed:bg-secondary/10"
                    size="sm"
                    aria-pressed={selectedId === entrance.id}
                    onClick={() =>
                      onSelect({
                        ...entrance,
                        name: `${place.name}، ${entrance.name}`,
                      })
                    }
                  >
                    {entrance.name}
                    {selectedId === entrance.id && (
                      <Check className="text-secondary" />
                    )}
                  </Button>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ) : (
          <Button
            key={place.id}
            type="button"
            variant="outlined"
            color="neutral"
            shape="rounded"
            className="h-auto min-h-14 justify-start border-border bg-muted/50 py-theme-xs whitespace-normal aria-pressed:border-secondary aria-pressed:bg-secondary/10"
            aria-pressed={selectedId === place.id}
            onClick={() => onSelect(place)}
          >
            {label}
          </Button>
        );
      })}
    </Accordion>
  );
}
