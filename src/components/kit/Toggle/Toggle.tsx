"use client";
import type { FC } from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";

import type { ToggleProps } from "./Toggle.types";
import { toggleVariants } from "./Toggle.styles";
const Toggle: FC<ToggleProps> = (inputProps) => {
  const {
    className,
    variant = "default",
    size = "default",
    ...props
  } = inputProps;
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={
        typeof className === "function"
          ? (state) =>
              toggleVariants({ variant, size, className: className(state) })
          : toggleVariants({ variant, size, className })
      }
      {...props}
    />
  );
};

export { Toggle, toggleVariants };
