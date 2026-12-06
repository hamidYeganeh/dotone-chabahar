import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { TOURIST_TRIP_MODE } from "@lib/trip-mode";
import { tripModeCardStyles } from "./TripModeCard.styles";

export function TripModeCard() {
  const t = useTranslations("home.modes");
  const styles = tripModeCardStyles();

  const rootClassName = styles.root();
  const artworkClassName = styles.artwork();
  const carClassName = styles.car();
  const labelClassName = styles.label();
  const TOURIST_TRIP_MODEText = t(TOURIST_TRIP_MODE);
  return (
    <Link
      href={{ pathname: "/trip", query: { mode: TOURIST_TRIP_MODE } }}
      prefetch
      transitionTypes={["push"]}
      className={rootClassName}
    >
      <div aria-hidden="true" className={artworkClassName}>
        <Image
          src="/home/trip-standard.webp"
          alt=""
          width={480}
          height={212}
          className={carClassName}
        />
      </div>
      <span className={labelClassName}>{TOURIST_TRIP_MODEText}</span>
    </Link>
  );
}
