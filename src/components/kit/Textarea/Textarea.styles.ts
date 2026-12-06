import { fieldControl } from "../Field/FieldControl.styles";
import { tv } from "tailwind-variants";

export const textareaSlots = tv({
  slots: {
    textareaTextarea: fieldControl({
      class: "field-sizing-content h-auto min-h-16 w-full resize-none",
    }),
  },
});
