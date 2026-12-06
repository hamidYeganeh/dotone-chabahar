import { tv } from "tailwind-variants";
export const fieldStyles = tv({
  slots: {
    group: "group/field-group flex w-full flex-col gap-theme-md",
    field: "group/field flex w-full flex-col gap-theme-xs",
    label: "typography-body-sm/Medium",
    error: "typography-body-xs text-destructive",
  },
});
