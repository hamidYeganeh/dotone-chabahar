import { tv } from "tailwind-variants";

export const inputOTPSlots = tv({
  slots: {
    inputOTPOTPInput: "disabled:cursor-not-allowed",
    inputOTPGroupDiv:
      "flex items-center rounded-theme-3xl has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
    inputOTPSlotDiv:
      "relative flex size-9 items-center justify-center border-y border-r border-input bg-input/50 typography-body-sm transition-all outline-none first:rounded-l-theme-3xl first:border-l last:rounded-r-theme-3xl aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/30 data-[active=true]:aria-invalid:ring-destructive/20 dark:data-[active=true]:aria-invalid:ring-destructive/40",
    inputOTPSlotDiv2:
      "pointer-events-none absolute inset-0 flex items-center justify-center",
    inputOTPSlotDiv3:
      "h-4 w-px animate-caret-blink bg-foreground duration-1000",
    inputOTPSeparatorDiv:
      "flex items-center [&_svg:not([class*='size-'])]:size-4",
  },
});
