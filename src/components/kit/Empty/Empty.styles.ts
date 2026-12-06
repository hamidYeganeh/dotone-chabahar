import { tv } from "tailwind-variants";

export const emptyMediaVariants = tv({
  base: "mb-theme-xs flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "flex size-10 shrink-0 items-center justify-center rounded-theme-xl bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const emptySlots = tv({
  slots: {
    emptyDiv:
      "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-theme-md rounded-theme-2xl border-dashed p-12 text-center text-balance",
    emptyHeaderDiv: "flex max-w-sm flex-col items-center gap-theme-xs",
    emptyTitleDiv: "typography-body-lg/Medium tracking-tight",
    emptyDescriptionDiv:
      "typography-body-sm leading-relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
    emptyContentDiv:
      "flex w-full max-w-sm min-w-0 flex-col items-center gap-theme-md typography-body-sm text-balance",
  },
});
