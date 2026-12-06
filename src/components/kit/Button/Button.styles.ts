import { tv } from "tailwind-variants";

export const buttonVariants = tv({
  base: "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  variants: {
    color: {
      primary:
        "[--button-fill:var(--primary)] [--button-ink:var(--primary-foreground)]",
      neutral: "[--button-fill:var(--muted)] [--button-ink:var(--foreground)]",
      secondary:
        "[--button-fill:var(--secondary)] [--button-ink:var(--secondary-foreground)]",
      success:
        "[--button-fill:var(--success)] [--button-ink:var(--success-foreground)]",
      warning:
        "[--button-fill:var(--warning)] [--button-ink:var(--warning-foreground)]",
      info: "[--button-fill:var(--info)] [--button-ink:var(--info-foreground)]",
      error:
        "[--button-fill:var(--destructive)] [--button-ink:var(--destructive-foreground)]",
    },
    variant: {
      contained:
        "bg-(--button-fill) text-(color:--button-ink) hover:bg-(--button-fill)/80",
      outlined:
        "border-(--button-fill) bg-background text-foreground hover:bg-(--button-fill)/15 aria-expanded:bg-(--button-fill)/15",
      ghost:
        "text-[color:color-mix(in_srgb,var(--button-fill)_45%,var(--foreground))] hover:bg-(--button-fill)/15 aria-expanded:bg-(--button-fill)/15",
    },
    isIconOnly: { true: "aspect-square px-0! gap-0" },
    shape: {
      pill: "rounded-theme-4xl",
      rounded: "rounded-theme-lg",
    },
    size: {
      md: "typography-body-sm/Medium h-12 gap-1.5 px-theme-md [&_svg:not([class*='size-'])]:size-5 has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
      xs: "h-6 gap-theme-2xs px-2.5 typography-body-xs/Medium has-data-[icon=inline-end]:pe-theme-xs has-data-[icon=inline-start]:ps-theme-xs [&_svg:not([class*='size-'])]:size-3",
      sm: "typography-body-sm/Medium h-8 gap-theme-2xs px-theme-sm has-data-[icon=inline-end]:pe-theme-xs has-data-[icon=inline-start]:ps-theme-xs",
      lg: "typography-body-sm/Medium h-10 gap-1.5 px-theme-md has-data-[icon=inline-end]:pe-theme-sm has-data-[icon=inline-start]:ps-theme-sm",
      xl: "h-12 gap-theme-xs px-theme-lg typography-body-md/Medium",
    },
  },
  defaultVariants: {
    color: "primary",
    variant: "contained",
    size: "md",
    shape: "pill",
  },
});
