import { tv } from "tailwind-variants";

export const savedTripCardStyles = tv({
  slots: {
    base: "gap-theme-md rounded-theme-xl border border-border p-theme-md text-card-foreground shadow-none ring-0",
    subtitle: "typography-body-xs/Medium text-muted-foreground",
    footer:
      "grid w-full min-h-16 grid-cols-3 gap-theme-xs rounded-theme-md! border border-border bg-muted/60 px-theme-sm py-theme-xs",
    footerImage: "h-auto w-full max-w-24 object-contain",
    service: "flex flex-col gap-theme-2xs",
    passengers:
      "flex items-center gap-theme-2xs whitespace-nowrap typography-body-xs/Medium text-muted-foreground [&>svg]:size-4 [&>svg]:shrink-0",
    fare: "relative flex flex-col items-end gap-theme-2xs ps-theme-sm whitespace-nowrap before:absolute before:inset-s-0 before:inset-y-theme-2xs before:w-px before:bg-border",
    footerTitle: "typography-body-sm/Bold",
  },
});
