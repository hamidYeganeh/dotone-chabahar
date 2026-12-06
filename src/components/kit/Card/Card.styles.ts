import { tv } from "tailwind-variants";

export const cardSlots = tv({
  slots: {
    cardDiv:
      "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-theme-4xl bg-card py-(--card-spacing) typography-body-sm text-card-foreground shadow-level-2 ring-1 ring-foreground/5 [--card-spacing:var(--spacing-theme-lg)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:var(--spacing-theme-md)] dark:ring-foreground/10 *:[img:first-child]:rounded-t-theme-4xl *:[img:last-child]:rounded-b-theme-4xl",
    cardHeaderDiv:
      "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 rounded-t-theme-4xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
    cardTitleDiv: "typography-body-md/Medium",
    cardDescriptionDiv: "typography-body-sm text-muted-foreground",
    cardActionDiv:
      "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
    cardContentDiv: "px-(--card-spacing)",
    cardFooterDiv:
      "flex items-center rounded-b-theme-4xl px-(--card-spacing) [.border-t]:pt-(--card-spacing)",
  },
});
