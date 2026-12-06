import { tv } from "tailwind-variants";

export const tripModeCardStyles = tv({
  slots: {
    root: "flex h-36 min-w-0 flex-col items-center justify-between gap-theme-xs rounded-theme-xl border border-border bg-card/60 px-theme-sm py-theme-sm text-card-foreground transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring",
    artwork: "grid w-full max-w-36 min-h-0 flex-1 place-items-center",
    car: "relative h-auto w-full object-contain",
    label: "typography-body-sm/Bold",
  },
});
