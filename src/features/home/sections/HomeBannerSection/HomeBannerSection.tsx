import Image from "next/image";
import { useTranslations } from "next-intl";
import { AspectRatio } from "@/components/kit/AspectRatio";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/kit/Carousel";

export function HomeBannerSection() {
  const t = useTranslations("home.banners");

  const dotoneText = t("dotone");
  return (
    <Carousel className="w-full max-w-full">
      <CarouselContent>
        <CarouselItem>
          <AspectRatio
            ratio={343 / 147}
            className="m-theme-2xs overflow-hidden rounded-theme-2xl bg-muted"
          >
            <Image
              src="/home/dotone-banner.webp"
              alt={dotoneText}
              fill
              sizes="(max-width: 576px) 100vw, 536px"
              className="object-cover"
            />
          </AspectRatio>
        </CarouselItem>
        <CarouselItem>
          <AspectRatio
            ratio={343 / 147}
            className="m-theme-2xs overflow-hidden rounded-theme-2xl bg-muted"
          >
            <Image
              src="/home/chabahar-coast.webp"
              alt="جاده ساحلی شرق چابهار"
              fill
              sizes="(max-width: 576px) 100vw, 536px"
              className="object-cover"
            />
          </AspectRatio>
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  );
}
