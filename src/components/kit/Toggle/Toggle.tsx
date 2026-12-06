"use client";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";

import type { ToggleProps } from "./Toggle.types";
import { toggleVariants } from "./Toggle.styles";
function Toggle(inputProps: ToggleProps) {
  const {
    className,
    variant = "default",
    size = "default",
    ...props
  } = inputProps;
  const togglePrimitiveClassName: React.ComponentProps<
    typeof TogglePrimitive
  >["className"] =
    typeof className === "function"
      ? function (state) {
          return toggleVariants({ variant, size, className: className(state) });
        }
      : toggleVariants({ variant, size, className });
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={togglePrimitiveClassName}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
