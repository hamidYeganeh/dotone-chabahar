"use client";
import { labelSlots } from "./Label.styles";
import type { FC } from "react";
import { cn } from "cn";
import type { LabelProps } from "./Label.types";

const styles = labelSlots();

const Label: FC<LabelProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <label
      data-slot="label"
      className={cn(styles.labelLabel(), className)}
      {...props}
    />
  );
};

export { Label };
