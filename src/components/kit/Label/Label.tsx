"use client";
import { labelSlots } from "./Label.styles";
import { cn } from "cn";
import type { LabelProps } from "./Label.types";

const styles = labelSlots();

function Label(inputProps: LabelProps) {
  const { className, ...props } = inputProps;
  const labelClassName = cn(styles.labelLabel(), className);
  return <label data-slot="label" className={labelClassName} {...props} />;
}

export { Label };
