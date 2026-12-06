import type * as React from "react";
import type { VariantProps } from "tailwind-variants";
import type { Button } from "@kit/Button";
import type {
  inputGroupAddonVariants,
  inputGroupButtonVariants,
} from "./InputGroup.styles";
export type InputGroupProps = React.ComponentProps<"div">;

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

export type InputGroupInputProps = React.ComponentProps<"input">;

export type InputGroupTextareaProps = React.ComponentProps<"textarea">;
