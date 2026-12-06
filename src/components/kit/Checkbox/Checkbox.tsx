"use client";
import { checkboxSlots } from "./Checkbox.styles";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { CheckIcon } from "lucide-react";
import type { CheckboxProps } from "./Checkbox.types";

const styles = checkboxSlots();

function Checkbox(inputProps: CheckboxProps) {
  const { className, ...props } = inputProps;
  const rootClassName = cn(styles.checkboxRoot(), className);
  const indicatorClassName = styles.checkboxIndicator();
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={rootClassName}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={indicatorClassName}
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
