import Image from "next/image";
import { MapPin, Users } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { Card, CardContent, CardFooter } from "@/components/kit/Card";
import { savedTripCardStyles } from "./SavedTripCard.styles";

export const SavedTripCard = () => {
  const styles = savedTripCardStyles();
  const t = useTranslations("home.saved");
  const format = useFormatter();

  const stop = (label: "from" | "to") => (
    <div className={styles.stop()}>
      <p className={styles.place()}>
        <span className="sr-only">{t(label)} </span>
        {t("bridge")}
      </p>
      <p className={styles.subtitle()}>{t("address")}</p>
    </div>
  );

  return (
    <Card className={styles.base()}>
      <CardContent className={styles.route()}>
        <div aria-hidden="true" className={styles.track()}>
          <span className={styles.origin()} />
          <span className={styles.line()}>
            <Image
              src="/home/track-car.webp"
              width={68}
              height={144}
              alt=""
              className={styles.marker()}
            />
          </span>
          <MapPin className={styles.pin()} />
        </div>
        {stop("from")}
        <p className={styles.distance()}>{t("distance", { km: 21 })}</p>
        {stop("to")}
      </CardContent>
      <CardFooter className={styles.footer()}>
        <Image
          src="/home/sedan.webp"
          width={480}
          height={207}
          alt=""
          className={styles.footerImage()}
        />
        <div className={styles.service()}>
          <p className={styles.footerTitle()}>{t("economy")}</p>
          <p className={styles.passengers()}>
            <Users aria-hidden="true" />
            {t("passengers", { count: 4 })}
          </p>
        </div>
        <div className={styles.fare()}>
          <p className={styles.footerTitle()}>{format.number(1523000)}</p>
          <p className={styles.subtitle()}>{t("currency")}</p>
        </div>
      </CardFooter>
    </Card>
  );
};
