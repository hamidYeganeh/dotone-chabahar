import { fieldControl } from "../Field/FieldControl.styles";
import { tv } from "tailwind-variants";

export const inputOTPSlots = tv({
  slots: {
    container: "group/otp flex items-center has-disabled:opacity-50",
    inputOTPOTPInput: "disabled:cursor-not-allowed",
    inputOTPGroupDiv: "flex min-w-0 items-center gap-theme-xs",
    inputOTPSlotDiv: fieldControl({
      class:
        "relative flex w-12 min-w-0 shrink items-center justify-center px-0 group-has-[[data-color=primary]]/otp:[--field-border:var(--foreground)] group-has-[[data-color=success]]/otp:[--field-border:var(--color-theme-success)] group-has-[[data-color=warning]]/otp:[--field-border:var(--color-theme-warning)] group-has-aria-invalid/otp:[--field-border:var(--color-theme-error)] group-has-aria-invalid/otp:[--field-fill:color-mix(in_srgb,var(--destructive)_8%,var(--background))] group-has-aria-invalid/otp:[--field-text:var(--destructive)] group-has-[[data-color=error]]/otp:[--field-border:var(--color-theme-error)] group-has-[[data-color=error]]/otp:[--field-fill:color-mix(in_srgb,var(--destructive)_8%,var(--background))] group-has-[[data-color=error]]/otp:[--field-text:var(--destructive)] data-[active=true]:border-foreground",
    }),
    inputOTPSlotDiv2:
      "pointer-events-none absolute inset-0 flex items-center justify-center",
    inputOTPSlotDiv3:
      "h-4 w-px animate-caret-blink bg-foreground duration-1000",
    inputOTPSeparatorDiv:
      "flex items-center [&_svg:not([class*='size-'])]:size-4",
  },
});
