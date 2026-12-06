import { tv } from "tailwind-variants";

export const toggleVariants = tv({
  base: "group/toggle inline-flex items-center justify-center gap-theme-2xs rounded-theme-3xl typography-body-sm/Medium whitespace-nowrap transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-pressed:bg-muted dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "border border-input bg-transparent hover:bg-muted",
    },
    size: {
      default:
        "h-9 min-w-9 px-theme-sm has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
      sm: "h-8 min-w-8 px-theme-sm has-data-[icon=inline-end]:pr-theme-xs has-data-[icon=inline-start]:pl-theme-xs",
      lg: "h-10 min-w-10 px-theme-md has-data-[icon=inline-end]:pr-theme-sm has-data-[icon=inline-start]:pl-theme-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});
