import type { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import type { VariantProps } from "tailwind-variants";
import type { toggleVariants } from "./Toggle.styles";
export type ToggleProps = TogglePrimitive.Props &
  VariantProps<typeof toggleVariants>;
