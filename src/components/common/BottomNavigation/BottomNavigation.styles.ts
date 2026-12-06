import { tv } from "tailwind-variants";

export const bottomNavigationStyles = tv({
  slots: {
    root: "[:root:active-view-transition-type(slide)_&]:[view-transition-name:bottom-navigation] fixed inset-x-0 bottom-0 z-10 mx-auto flex h-theme-bottom-navigation w-full max-w-xl border-t bg-background/95 pr-theme-safe-right pb-theme-safe-bottom pl-theme-safe-left shadow-lg",
    item: "relative grid min-w-0 flex-1 content-center justify-items-center gap-1 text-xs text-muted-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
    indicator: "absolute top-0 h-0.75 w-5.5 rounded-b bg-current",
  },
});
