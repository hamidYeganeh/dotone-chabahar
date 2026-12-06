import { tv } from "tailwind-variants";

export const inputOTPSlots = tv({
  slots: {
    inputOTPOTPInput: "disabled:cursor-not-allowed",
    inputOTPGroupDiv: "flex min-w-0 items-center gap-2",
    inputOTPSlotDiv:
      "kit-field relative flex w-12 min-w-0 shrink items-center justify-center px-0",
    inputOTPSlotDiv2:
      "pointer-events-none absolute inset-0 flex items-center justify-center",
    inputOTPSlotDiv3:
      "h-4 w-px animate-caret-blink bg-foreground duration-1000",
    inputOTPSeparatorDiv:
      "flex items-center [&_svg:not([class*='size-'])]:size-4",
  },
});
