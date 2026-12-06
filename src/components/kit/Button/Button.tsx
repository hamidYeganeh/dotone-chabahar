"use client";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { buttonVariants } from "./Button.styles";
import type { ButtonProps } from "./Button.types";

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={
        typeof className === "function"
          ? (state) =>
              buttonVariants({ variant, size, className: className(state) })
          : buttonVariants({ variant, size, className })
      }
      {...props}
    />
  );
}
