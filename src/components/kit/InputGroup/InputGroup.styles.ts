import { tv } from "tailwind-variants";

export const inputGroupAddonVariants = tv({
  base: "flex h-auto cursor-text items-center justify-center gap-theme-xs py-theme-xs typography-body-sm/Medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 **:data-[slot=kbd]:rounded-theme-3xl **:data-[slot=kbd]:bg-muted-foreground/10 **:data-[slot=kbd]:px-1.5 [&>svg:not([class*='size-'])]:size-4",
  variants: {
    align: {
      "inline-start":
        "order-first pl-theme-sm has-[>button]:-ml-1 has-[>kbd]:-ml-1",
      "inline-end":
        "order-last pr-theme-sm has-[>button]:-mr-1 has-[>kbd]:-mr-1",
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
      "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-theme-4xl border border-transparent bg-input/50 transition-[color,box-shadow,background-color] outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-data-[align=block-end]:rounded-theme-3xl has-data-[align=block-start]:rounded-theme-3xl has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/30 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[textarea]:rounded-theme-2xl has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-theme-sm has-[>[data-align=block-start]]:[&>input]:pb-theme-sm has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
    inputGroupTextSpan:
      "flex items-center gap-theme-xs typography-body-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    inputGroupInputInput:
      "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent",
    inputGroupTextareaTextarea:
      "flex-1 resize-none rounded-none border-0 bg-transparent py-2.5 shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent",
  },
});
