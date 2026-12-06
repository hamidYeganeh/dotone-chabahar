"use client";
import { carouselSlots } from "./Carousel.styles";
import type { FC } from "react";
import * as React from "react";
import { cn } from "cn";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@kit/Button";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type {
  CarouselApi,
  CarouselContextProps,
  CarouselRootProps,
  CarouselContentProps,
  CarouselItemProps,
  CarouselPreviousProps,
  CarouselNextProps,
} from "./Carousel.types";

const styles = carouselSlots();

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

const Carousel: FC<CarouselRootProps> = (inputProps) => {
  const {
    orientation = "horizontal",
    opts,
    setApi,
    plugins,
    className,
    children,
    ...props
  } = inputProps;
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins,
  );
  const subscribe = React.useCallback(
    (notify: () => void) => {
      api?.on("select", notify).on("reInit", notify);
      return () => {
        api?.off("select", notify).off("reInit", notify);
      };
    },
    [api],
  );
  const canScrollPrev = React.useSyncExternalStore(
    subscribe,
    () => api?.canScrollPrev() ?? false,
    () => false,
  );
  const canScrollNext = React.useSyncExternalStore(
    subscribe,
    () => api?.canScrollNext() ?? false,
    () => false,
  );

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext],
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation:
          orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn(styles.carouselDiv(), className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
};

const CarouselContent: FC<CarouselContentProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  const { carouselRef, orientation } = useCarousel();

  return (
    <div
      ref={carouselRef}
      className={styles.carouselContentDiv()}
      data-slot="carousel-content"
    >
      <div
        className={cn(
          styles.carouselContentDiv2(),
          orientation === "horizontal"
            ? styles.carouselContentDiv3()
            : styles.carouselContentDiv4(),
          className,
        )}
        {...props}
      />
    </div>
  );
};

const CarouselItem: FC<CarouselItemProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  const { orientation } = useCarousel();

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        styles.carouselItemDiv(),
        orientation === "horizontal"
          ? styles.carouselItemDiv2()
          : styles.carouselItemDiv3(),
        className,
      )}
      {...props}
    />
  );
};

const CarouselPrevious: FC<CarouselPreviousProps> = (inputProps) => {
  const { className, variant = "outlined", size = "sm", ...props } = inputProps;
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <Button
      isIconOnly
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        styles.carouselPreviousButton(),
        orientation === "horizontal"
          ? styles.carouselPreviousButton2()
          : styles.carouselPreviousButton3(),
        className,
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ChevronLeftIcon />
      <span className={styles.carouselPreviousSpan()}>Previous slide</span>
    </Button>
  );
};

const CarouselNext: FC<CarouselNextProps> = (inputProps) => {
  const { className, variant = "outlined", size = "sm", ...props } = inputProps;
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <Button
      isIconOnly
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        styles.carouselNextButton(),
        orientation === "horizontal"
          ? styles.carouselNextButton2()
          : styles.carouselNextButton3(),
        className,
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ChevronRightIcon />
      <span className={styles.carouselNextSpan()}>Next slide</span>
    </Button>
  );
};

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
};
