"use client";
import { checkboxSlots } from "./Checkbox.styles";
import type { FC } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { CheckIcon } from "lucide-react";
import type { CheckboxProps } from "./Checkbox.types";

const styles = checkboxSlots();

const Checkbox: FC<CheckboxProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(styles.checkboxRoot(), className)}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={styles.checkboxIndicator()}
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
};

export { Checkbox };
