import { tv } from "tailwind-variants";

export const carouselSlots = tv({
  slots: {
    carouselDiv: "relative",
    carouselContentDiv: "overflow-hidden",
    carouselContentDiv2: "flex",
    carouselContentDiv3: "-ms-theme-md",
    carouselContentDiv4: "-mt-theme-md flex-col",
    carouselItemDiv: "min-w-0 shrink-0 grow-0 basis-full",
    carouselItemDiv2: "ps-theme-md",
    carouselItemDiv3: "pt-theme-md",
    carouselPreviousButton: "absolute touch-manipulation rounded-full",
    carouselPreviousButton2: "inset-y-0 -start-12 my-auto rtl:rotate-180",
    carouselPreviousButton3: "-top-12 left-1/2 -translate-x-1/2 rotate-90",
    carouselPreviousSpan: "sr-only",
    carouselNextButton: "absolute touch-manipulation rounded-full",
    carouselNextButton2: "inset-y-0 -end-12 my-auto rtl:rotate-180",
    carouselNextButton3: "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
    carouselNextSpan: "sr-only",
  },
});
