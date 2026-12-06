"use client";
import { carouselSlots } from "./Carousel.styles";
import * as React from "react";
import { cn } from "cn";
import { useDirection } from "@kit/Direction";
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

function Carousel(inputProps: CarouselRootProps) {
  const {
    orientation = "horizontal",
    opts,
    setApi,
    plugins,
    className,
    children,
    ...props
  } = inputProps;
  const contextDirection = useDirection();
  const direction = opts?.direction ?? contextDirection;
  const previousKey =
    orientation === "vertical"
      ? "ArrowUp"
      : direction === "rtl"
        ? "ArrowRight"
        : "ArrowLeft";
  const nextKey =
    orientation === "vertical"
      ? "ArrowDown"
      : direction === "rtl"
        ? "ArrowLeft"
        : "ArrowRight";
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      direction,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins,
  );
  const subscribe = React.useCallback(
    function (notify: () => void) {
      api?.on("select", notify).on("reInit", notify);
      return function () {
        api?.off("select", notify).off("reInit", notify);
      };
    },
    [api],
  );
  const canScrollPrev = React.useSyncExternalStore(
    subscribe,
    function () {
      return api?.canScrollPrev() ?? false;
    },
    function () {
      return false;
    },
  );
  const canScrollNext = React.useSyncExternalStore(
    subscribe,
    function () {
      return api?.canScrollNext() ?? false;
    },
    function () {
      return false;
    },
  );

  const scrollPrev = React.useCallback(
    function () {
      api?.scrollPrev();
    },
    [api],
  );

  const scrollNext = React.useCallback(
    function () {
      api?.scrollNext();
    },
    [api],
  );

  const handleKeyDown = React.useCallback(
    function (event: React.KeyboardEvent<HTMLDivElement>) {
      if (event.key === previousKey) {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === nextKey) {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext, previousKey, nextKey],
  );

  React.useEffect(
    function () {
      if (!api || !setApi) return;
      setApi(api);
    },
    [api, setApi],
  );

  const valueValue = {
    carouselRef,
    api: api,
    opts,
    orientation:
      orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
    scrollPrev,
    scrollNext,
    canScrollPrev,
    canScrollNext,
  };
  const divClassName = cn(styles.carouselDiv(), className);
  return (
    <CarouselContext.Provider value={valueValue}>
      <div
        onKeyDownCapture={handleKeyDown}
        className={divClassName}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent(inputProps: CarouselContentProps) {
  const { className, ...props } = inputProps;
  const { carouselRef, orientation } = useCarousel();

  const divClassName = styles.carouselContentDiv();
  const divClassName2 = cn(
    styles.carouselContentDiv2(),
    orientation === "horizontal"
      ? styles.carouselContentDiv3()
      : styles.carouselContentDiv4(),
    className,
  );
  return (
    <div
      ref={carouselRef}
      className={divClassName}
      data-slot="carousel-content"
    >
      <div className={divClassName2} {...props} />
    </div>
  );
}

function CarouselItem(inputProps: CarouselItemProps) {
  const { className, ...props } = inputProps;
  const { orientation } = useCarousel();

  const divClassName = cn(
    styles.carouselItemDiv(),
    orientation === "horizontal"
      ? styles.carouselItemDiv2()
      : styles.carouselItemDiv3(),
    className,
  );
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={divClassName}
      {...props}
    />
  );
}

function CarouselPrevious(inputProps: CarouselPreviousProps) {
  const { className, variant = "outlined", size = "sm", ...props } = inputProps;
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  const buttonClassName = cn(
    styles.carouselPreviousButton(),
    orientation === "horizontal"
      ? styles.carouselPreviousButton2()
      : styles.carouselPreviousButton3(),
    className,
  );
  const spanClassName = styles.carouselPreviousSpan();
  return (
    <Button
      isIconOnly
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={buttonClassName}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ChevronLeftIcon />
      <span className={spanClassName}>Previous slide</span>
    </Button>
  );
}

function CarouselNext(inputProps: CarouselNextProps) {
  const { className, variant = "outlined", size = "sm", ...props } = inputProps;
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  const buttonClassName = cn(
    styles.carouselNextButton(),
    orientation === "horizontal"
      ? styles.carouselNextButton2()
      : styles.carouselNextButton3(),
    className,
  );
  const spanClassName = styles.carouselNextSpan();
  return (
    <Button
      isIconOnly
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={buttonClassName}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ChevronRightIcon />
      <span className={spanClassName}>Next slide</span>
    </Button>
  );
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
};
