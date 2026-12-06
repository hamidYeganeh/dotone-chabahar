import type { FC } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { LogoProps } from "./Logo.types";
export const Logo: FC<LogoProps> = (props) => {
  const { alt, className } = props;
  const t = useTranslations("brand");
  return (
    <Image
      src="/home/one-trip.svg"
      alt={alt ?? t("name")}
      width={44}
      height={38}
      className={className}
      unoptimized
    />
  );
};
