import { tv } from "tailwind-variants";

export const accordionStyles = tv({
  slots: {
    root: "flex w-full flex-col overflow-hidden rounded-theme-2xl border",
    item: "not-last:border-b data-open:bg-muted/50",
    header: "flex",
    trigger:
      "group/accordion-trigger relative flex flex-1 items-start justify-between gap-theme-lg border border-transparent p-theme-md text-start typography-body-sm/Medium transition-all outline-none hover:underline aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
    collapsedIcon:
      "pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden",
    expandedIcon:
      "pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline",
    panel: "overflow-hidden px-theme-md typography-body-sm",
    content:
      "pt-0 pb-theme-md [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-theme-md",
  },
});
