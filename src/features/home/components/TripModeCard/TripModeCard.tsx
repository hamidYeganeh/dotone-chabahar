import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { tripModeCardStyles } from "./TripModeCard.styles";

type TripModeCardProps = {
  mode: "standard" | "hourly";
};

export const TripModeCard = ({ mode }: TripModeCardProps) => {
  const t = useTranslations("home.modes");
  const styles = tripModeCardStyles();

  return (
    <Link
      href={{ pathname: "/trip", query: { mode } }}
      transitionTypes={["slide", "nav-forward"]}
      className={styles.root()}
    >
      <div aria-hidden="true" className={styles.artwork()}>
        <Image
          src={`/home/trip-${mode}.webp`}
          alt=""
          width={480}
          height={mode === "standard" ? 212 : 234}
          className={styles.car()}
        />
      </div>
      <span className={styles.label()}>{t(mode)}</span>
    </Link>
  );
};
