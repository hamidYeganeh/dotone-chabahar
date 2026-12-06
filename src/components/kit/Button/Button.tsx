"use client";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { Spinner } from "@kit/Spinner";
import { buttonVariants } from "./Button.styles";
import type { ButtonProps } from "./Button.types";

export function Button(inputProps: ButtonProps) {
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
  const buttonPrimitiveClassName: React.ComponentProps<
    typeof ButtonPrimitive
  >["className"] =
    typeof className === "function"
      ? function (state) {
          return buttonVariants({
            color,
            variant,
            size,
            isIconOnly,
            shape,
            className: className(state),
          });
        }
      : buttonVariants({
          color,
          variant,
          size,
          isIconOnly,
          shape,
          className,
        });
  return (
    <ButtonPrimitive
      data-slot="button"
      data-color={color}
      data-variant={variant}
      disabled={disabled || isPending}
      aria-busy={isPending || undefined}
      className={buttonPrimitiveClassName}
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
}
