import { tv } from "tailwind-variants";

export const labelSlots = tv({
  slots: {
    labelLabel:
      "flex items-center gap-theme-xs typography-body-sm/Medium leading-none select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
  },
});
