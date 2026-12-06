import type { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import type { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "tailwind-variants";
import type { toggleVariants } from "@kit/Toggle";

export type ToggleGroupProps = ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  };

export type ToggleGroupItemProps = TogglePrimitive.Props &
  VariantProps<typeof toggleVariants>;
