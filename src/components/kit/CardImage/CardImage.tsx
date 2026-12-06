import { cardImageSlots } from "./CardImage.styles";
import { cn } from "cn";
import Image from "next/image";
import type { CardImageProps } from "./CardImage.types";
const styles = cardImageSlots();

export function CardImage(inputProps: CardImageProps) {
  const { alt, className, ...props } = inputProps;
  const imageClassName = cn(styles.cardImageImage(), className);
  return (
    <Image
      alt={alt}
      data-slot="card-image"
      className={imageClassName}
      {...props}
    />
  );
}
