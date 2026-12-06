import Image from "next/image";
import { MapPin, Users } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Card, CardContent, CardFooter } from "@/components/kit/Card";
import { savedTripCardStyles } from "./SavedTripCard.styles";

export function SavedTripCard() {
  const styles = savedTripCardStyles();
  const t = useTranslations("home.saved");
  const format = useFormatter();

  function renderStop(label: "from" | "to") {
    const stopClassName = styles.stop();
    const placeClassName = styles.place();
    const labelText = t(label);
    const bridgeText = t("bridge");
    const subtitleClassName = styles.subtitle();
    const addressText = t("address");
    return (
      <div className={stopClassName}>
        <p className={placeClassName}>
          <span className="sr-only">{labelText} </span>
          {bridgeText}
        </p>
        <p className={subtitleClassName}>{addressText}</p>
      </div>
    );
  }

  const originStop = renderStop("from");
  const destinationStop = renderStop("to");
  const baseClassName = styles.base();
  const routeClassName = styles.route();
  const trackClassName = styles.track();
  const originClassName = styles.origin();
  const lineClassName = styles.line();
  const markerClassName = styles.marker();
  const pinClassName = styles.pin();
  const distanceClassName = styles.distance();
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
      <CardContent className={routeClassName}>
        <div aria-hidden="true" className={trackClassName}>
          <span className={originClassName} />
          <span className={lineClassName}>
            <Image
              src="/home/track-car.webp"
              width={68}
              height={144}
              alt=""
              className={markerClassName}
            />
          </span>
          <MapPin className={pinClassName} />
        </div>
        {originStop}
        <p className={distanceClassName}>{distanceText}</p>
        {destinationStop}
      </CardContent>
      <CardFooter className={footerClassName}>
        <Image
          src="/home/sedan.webp"
          width={480}
          height={207}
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
