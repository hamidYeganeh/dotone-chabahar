import type { FieldColor, InputProps } from "@kit/Input";
import type * as React from "react";
import type { VariantProps } from "tailwind-variants";
import type { Button } from "@kit/Button";
import type {
  inputGroupAddonVariants,
  inputGroupButtonVariants,
} from "./InputGroup.styles";
export type InputGroupProps = Omit<React.ComponentProps<"div">, "color"> & {
  color?: FieldColor;
};

export type InputGroupAddonProps = React.ComponentProps<"div"> &
  VariantProps<typeof inputGroupAddonVariants>;

export type InputGroupButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "size" | "type"
> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset";
  };

export type InputGroupTextProps = React.ComponentProps<"span">;

export type InputGroupInputProps = InputProps;

export type InputGroupTextareaProps = React.ComponentProps<"textarea">;
