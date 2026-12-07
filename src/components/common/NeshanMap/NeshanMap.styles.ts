import { tv } from "tailwind-variants";

export const mapPinStyles = {
  currentLocation:
    "pointer-events-none size-theme-md rounded-full border-2 border-card bg-secondary shadow-[0_0_0_var(--spacing-theme-xl)_color-mix(in_srgb,var(--secondary)_12%,transparent)]",
  pin: [
    "pointer-events-none h-[calc(var(--pin-size)+var(--pin-stem))] w-(--pin-size) [--pin-fill:var(--primary)] [--pin-size:calc(var(--spacing)*6)] [--pin-stem:var(--spacing-theme-sm)] data-[stop=destination]:[--pin-fill:var(--secondary)]",
    "[background:radial-gradient(circle_at_bottom_center,var(--pin-fill)_2px,transparent_3px),linear-gradient(var(--pin-fill),var(--pin-fill))_bottom_center/2px_var(--pin-stem)_no-repeat]",
    "before:block before:h-(--pin-size) before:rounded-theme-sm before:content-['']",
    "before:[background:radial-gradient(circle,var(--card)_1px,transparent_2px_3px,var(--card)_3px_4px,transparent_5px),var(--pin-fill)]",
    "[&>span]:absolute [&>span]:top-0 [&>span]:right-full [&>span]:grid [&>span]:h-(--pin-size) [&>span]:place-items-center [&>span]:rounded-l-theme-sm [&>span]:bg-card [&>span]:px-theme-xs [&>span]:[font-family:var(--font-iransansx),sans-serif] [&>span]:typography-body-xs/Medium [&>span]:whitespace-nowrap [&>span]:text-card-foreground",
  ].join(" "),
};

export const neshanMapStyles = tv({
  slots: {
    root: "relative min-h-0 flex-1 bg-muted",
    map: "absolute inset-0 h-full w-full",
    status:
      "pointer-events-none absolute inset-x-0 top-20 grid place-items-center gap-theme-xs px-4 text-center typography-body-sm text-muted-foreground",
    message: "inline-block rounded-lg bg-background px-4 py-2",
  },
});
