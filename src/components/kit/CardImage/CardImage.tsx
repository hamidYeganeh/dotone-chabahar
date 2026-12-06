import { cardImageSlots } from "./CardImage.styles";
import type { FC } from "react";
import { cn } from "cn";
import Image from "next/image";
import type { CardImageProps } from "./CardImage.types";
const styles = cardImageSlots();

export const CardImage: FC<CardImageProps> = (inputProps) => {
  const { alt, className, ...props } = inputProps;
  return (
    <Image
      alt={alt}
      data-slot="card-image"
      className={cn(styles.cardImageImage(), className)}
      {...props}
    />
  );
};
