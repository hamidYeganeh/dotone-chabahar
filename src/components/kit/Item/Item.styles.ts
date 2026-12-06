import { tv } from "tailwind-variants";

export const itemVariants = tv({
  base: "group/item flex w-full flex-wrap items-center rounded-theme-2xl border typography-body-sm transition-colors duration-100 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-muted",
  variants: {
    variant: {
      default: "border-transparent",
      outline: "border-border",
      muted: "border-transparent bg-muted/50",
    },
    size: {
      default: "gap-3.5 px-theme-md py-3.5",
      sm: "gap-3.5 px-3.5 py-theme-sm",
      xs: "gap-2.5 px-theme-sm py-2.5 in-data-[slot=dropdown-menu-content]:p-0 in-data-[slot=menu-content]:p-0",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export const itemMediaVariants = tv({
  base: "flex shrink-0 items-center justify-center gap-theme-xs group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "[&_svg:not([class*='size-'])]:size-4",
      image:
        "size-10 overflow-hidden rounded-theme-xl group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 group-data-[size=xs]/item:rounded-theme-lg [&_img]:size-full [&_img]:object-cover",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const itemSlots = tv({
  slots: {
    itemGroupDiv:
      "group/item-group flex w-full flex-col gap-theme-md has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-theme-xs",
    itemSeparatorSeparator: "my-theme-xs",
    itemContentDiv:
      "flex flex-1 flex-col gap-theme-2xs group-data-[size=xs]/item:gap-0.5 [&+[data-slot=item-content]]:flex-none",
    itemTitleDiv:
      "line-clamp-1 flex w-fit items-center gap-theme-xs typography-body-sm/Medium leading-snug underline-offset-4",
    itemDescriptionP:
      "line-clamp-2 text-start typography-body-sm/Regular text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    itemActionsDiv: "flex items-center gap-theme-xs",
    itemHeaderDiv: "flex basis-full items-center justify-between gap-theme-xs",
    itemFooterDiv: "flex basis-full items-center justify-between gap-theme-xs",
  },
});
