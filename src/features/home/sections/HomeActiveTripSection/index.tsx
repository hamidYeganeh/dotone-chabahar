import Link from "next/link";
import { useTranslations } from "next-intl";
import { RouteTimeline } from "@common/RouteTimeline";
import { Badge } from "@kit/Badge";
import { Card, CardContent, CardHeader } from "@kit/Card";

export type ActiveTrip = {
  status: "pending" | "assigned" | "completed";
  origin: { name: string; address: string };
  destination?: { name: string; address: string };
};

export function HomeActiveTripSection({ trip }: { trip: ActiveTrip | null }) {
  const t = useTranslations("home.active");
  if (!trip) return null;
  return (
    <section
      aria-labelledby="active-trip-title"
      className="flex flex-col gap-theme-sm"
    >
      <h2 id="active-trip-title" className="typography-body-md/Medium">
        {t("title")}
      </h2>

      <Link href="/trip" transitionTypes={["push"]} aria-label={t("open")}>
        <Card className="gap-theme-sm rounded-theme-xl border border-border p-theme-md ring-0">
          <CardHeader className="px-0">
            <Badge variant="outline">{t(trip.status)}</Badge>
          </CardHeader>
          <CardContent className="px-0">
            <RouteTimeline
              origin={{ ...trip.origin, label: t("origin") }}
              destination={
                trip.destination && {
                  ...trip.destination,
                  label: t("destination"),
                }
              }
            />
          </CardContent>
        </Card>
      </Link>
    </section>
  );
}
