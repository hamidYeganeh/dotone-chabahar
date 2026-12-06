import type { ComponentProps } from "react";

export type FieldColor =
  "default" | "primary" | "success" | "warning" | "error";
export type InputProps = Omit<ComponentProps<"input">, "size" | "color"> & {
  color?: FieldColor;
  size?: "md" | number;
};
