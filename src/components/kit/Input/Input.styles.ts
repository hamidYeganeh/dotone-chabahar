import { fieldControl } from "../Field/FieldControl.styles";
import { tv } from "tailwind-variants";

export const inputSlots = tv({
  slots: {
    inputInputPrimitive: fieldControl({
      class:
        "w-full min-w-0 not-forced-colors:autofill:shadow-[inset_0_0_0_100vmax_var(--field-fill)] not-forced-colors:autofill:[-webkit-text-fill-color:var(--field-text)] autofill:caret-(--field-text) [&::-webkit-calendar-picker-indicator]:size-5",
    }),
  },
});
