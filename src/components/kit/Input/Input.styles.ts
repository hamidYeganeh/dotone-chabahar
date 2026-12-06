import { tv } from "tailwind-variants";

export const inputSlots = tv({
  slots: {
    inputInputPrimitive:
      "h-9 w-full min-w-0 rounded-theme-3xl border border-transparent bg-input/50 px-theme-sm py-theme-2xs typography-body-md transition-[color,box-shadow,background-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:typography-body-sm/Medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:typography-body-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  },
});
