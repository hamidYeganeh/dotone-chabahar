import type { Button as ButtonPrimitive } from "@base-ui/react/button";
import type { VariantProps } from "tailwind-variants";
import type { buttonVariants } from "./Button.styles";

export type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & { isPending?: boolean };
