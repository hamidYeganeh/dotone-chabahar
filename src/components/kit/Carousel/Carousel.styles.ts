import { tv } from "tailwind-variants";

export const carouselSlots = tv({
  slots: {
    carouselDiv: "relative",
    carouselContentDiv: "overflow-hidden",
    carouselContentDiv2: "flex",
    carouselContentDiv3: "-ml-4",
    carouselContentDiv4: "-mt-4 flex-col",
    carouselItemDiv: "min-w-0 shrink-0 grow-0 basis-full",
    carouselItemDiv2: "pl-theme-md",
    carouselItemDiv3: "pt-theme-md",
    carouselPreviousButton: "absolute touch-manipulation rounded-full",
    carouselPreviousButton2: "inset-y-0 -left-12 my-auto",
    carouselPreviousButton3: "-top-12 left-1/2 -translate-x-1/2 rotate-90",
    carouselPreviousSpan: "sr-only",
    carouselNextButton: "absolute touch-manipulation rounded-full",
    carouselNextButton2: "inset-y-0 -right-12 my-auto",
    carouselNextButton3: "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
    carouselNextSpan: "sr-only",
  },
});
