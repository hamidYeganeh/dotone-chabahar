import { RouteTimeline } from "@common/RouteTimeline";
import Image from "next/image";
import { Users } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Card, CardContent, CardFooter } from "@/components/kit/Card";
import { savedTripCardStyles } from "./SavedTripCard.styles";

export function SavedTripCard() {
  const styles = savedTripCardStyles();
  const t = useTranslations("home.saved");
  const format = useFormatter();

  const baseClassName = styles.base();
  const stop = { name: t("bridge"), address: t("address") };
  const distanceText = t("distance", { km: 21 });
  const footerClassName = styles.footer();
  const footerImageClassName = styles.footerImage();
  const serviceClassName = styles.service();
  const footerTitleClassName = styles.footerTitle();
  const economyText = t("economy");
  const passengersClassName = styles.passengers();
  const passengersText = t("passengers", { count: 4 });
  const fareClassName = styles.fare();
  const formattedFare = format.number(1523000);
  const subtitleClassName = styles.subtitle();
  const currencyText = t("currency");
  return (
    <Card className={baseClassName}>
      <CardContent className="px-0">
        <RouteTimeline
          origin={{ ...stop, label: t("from") }}
          destination={{ ...stop, label: t("to") }}
          distance={distanceText}
        />
      </CardContent>
      <CardFooter className={footerClassName}>
        <Image
          src="/home/trip-sedan.webp"
          width={440}
          height={143}
          alt=""
          className={footerImageClassName}
        />
        <div className={serviceClassName}>
          <p className={footerTitleClassName}>{economyText}</p>
          <p className={passengersClassName}>
            <Users aria-hidden="true" />
            {passengersText}
          </p>
        </div>
        <div className={fareClassName}>
          <p className={footerTitleClassName}>{formattedFare}</p>
          <p className={subtitleClassName}>{currencyText}</p>
        </div>
      </CardFooter>
    </Card>
  );
}
