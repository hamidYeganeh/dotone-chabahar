import { tv } from "tailwind-variants";

export const accordionStyles = tv({
  slots: {
    root: "flex w-full flex-col overflow-hidden rounded-2xl border",
    item: "not-last:border-b data-open:bg-muted/50",
    header: "flex",
    trigger:
      "group/accordion-trigger relative flex flex-1 items-start justify-between gap-6 border border-transparent p-4 text-start text-sm font-medium transition-all outline-none hover:underline aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4 **:data-[slot=accordion-trigger-icon]:text-muted-foreground",
    collapsedIcon:
      "pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden",
    expandedIcon:
      "pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline",
    panel: "overflow-hidden px-4 text-sm",
    content:
      "pt-0 pb-4 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
  },
});
