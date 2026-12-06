import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { TOURIST_TRIP_MODE } from "@lib/trip-mode";
import { tripModeCardStyles } from "./TripModeCard.styles";

export const TripModeCard = () => {
  const t = useTranslations("home.modes");
  const styles = tripModeCardStyles();

  return (
    <Link
      href={{ pathname: "/trip", query: { mode: TOURIST_TRIP_MODE } }}
      prefetch
      transitionTypes={["push"]}
      className={styles.root()}
    >
      <div aria-hidden="true" className={styles.artwork()}>
        <Image
          src="/home/trip-standard.webp"
          alt=""
          width={480}
          height={212}
          className={styles.car()}
        />
      </div>
      <span className={styles.label()}>{t(TOURIST_TRIP_MODE)}</span>
    </Link>
  );
};
