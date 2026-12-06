import { tv } from "tailwind-variants";

export const inputGroupAddonVariants = tv({
  base: "flex h-auto cursor-text items-center justify-center gap-theme-xs typography-body-sm/Medium text-inherit select-none group-data-[disabled=true]/input-group:opacity-50 **:data-[slot=kbd]:rounded-theme-3xl **:data-[slot=kbd]:bg-muted-foreground/10 **:data-[slot=kbd]:px-1.5 [&>svg:not([class*='size-'])]:size-5",
  variants: {
    align: {
      "inline-start": "order-first has-[>button]:-ms-1 has-[>kbd]:-ms-1",
      "inline-end": "order-last has-[>button]:-me-1 has-[>kbd]:-me-1",
      "block-start":
        "order-first w-full justify-start px-theme-sm pt-theme-sm group-has-[>input]/input-group:pt-3.5 [.border-b]:pb-3.5",
      "block-end":
        "order-last w-full justify-start px-theme-sm pb-theme-sm group-has-[>input]/input-group:pb-3.5 [.border-t]:pt-3.5",
    },
  },
  defaultVariants: {
    align: "inline-start",
  },
});

export const inputGroupButtonVariants = tv({
  base: "flex items-center gap-theme-xs rounded-theme-4xl typography-body-sm shadow-none",
  variants: {
    size: {
      xs: "h-6 gap-theme-2xs rounded-theme-xl px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "",
    },
  },
  defaultVariants: {
    size: "xs",
  },
});

export const inputGroupSlots = tv({
  slots: {
    inputGroupDiv:
      "kit-field group/input-group relative flex w-full min-w-0 items-center gap-2 has-[textarea]:h-auto has-[>[data-align^=block]]:h-auto has-[>[data-align^=block]]:flex-col",
    inputGroupTextSpan:
      "flex items-center gap-theme-xs typography-body-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5",
    inputGroupInputInput:
      "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent",
    inputGroupTextareaTextarea:
      "flex-1 resize-none rounded-none border-0 bg-transparent py-2.5 shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent",
  },
});
