import { tv } from "tailwind-variants";

export const neshanMapStyles = tv({
  slots: {
    root: "relative min-h-0 flex-1 bg-muted",
    map: "absolute inset-0 h-full w-full",
    status:
      "pointer-events-none absolute inset-x-0 top-20 grid place-items-center gap-theme-xs px-4 text-center text-sm text-muted-foreground",
    message: "inline-block rounded-lg bg-background px-4 py-2",
  },
});
