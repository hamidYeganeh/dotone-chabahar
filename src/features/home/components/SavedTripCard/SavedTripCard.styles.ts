import { tv } from "tailwind-variants";

export const savedTripCardStyles = tv({
  slots: {
    base: "gap-theme-md rounded-theme-xl border border-border p-theme-md text-card-foreground shadow-none ring-0",
    route:
      "grid grid-cols-[auto_1fr] items-center gap-x-theme-sm gap-y-theme-sm px-0",
    track: "row-span-3 flex w-5 flex-col items-center self-stretch py-theme-sm",
    origin: "size-2 rounded-full border-2 border-current",
    line: "my-theme-2xs flex w-0.5 flex-1 items-center justify-center rounded-full bg-linear-to-b from-transparent to-current",
    marker: "h-theme-lg w-auto max-w-none shrink-0",
    pin: "size-5",
    stop: "grid gap-theme-2xs",
    place: "typography-body-sm/Medium",
    subtitle: "typography-body-xs/Medium text-muted-foreground",
    distance: "typography-body-xs/Medium text-distance-foreground",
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
