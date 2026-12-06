"use client";
import type { FC } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { Spinner } from "@kit/Spinner";
import { buttonVariants } from "./Button.styles";
import type { ButtonProps } from "./Button.types";

export const Button: FC<ButtonProps> = (inputProps) => {
  const {
    className,
    color = "primary",
    variant = "contained",
    size = "md",
    isPending = false,
    isIconOnly,
    shape,
    disabled,
    children,
    ...props
  } = inputProps;
  return (
    <ButtonPrimitive
      data-slot="button"
      data-color={color}
      data-variant={variant}
      disabled={disabled || isPending}
      aria-busy={isPending || undefined}
      className={
        typeof className === "function"
          ? (state) =>
              buttonVariants({
                color,
                variant,
                size,
                isIconOnly,
                shape,
                className: className(state),
              })
          : buttonVariants({
              color,
              variant,
              size,
              isIconOnly,
              shape,
              className,
            })
      }
      {...props}
    >
      {isPending && <Spinner aria-hidden="true" />}
      {isPending && isIconOnly ? (
        <span className="sr-only">{children}</span>
      ) : (
        children
      )}
    </ButtonPrimitive>
  );
};
