"use client";
import { separatorSlots } from "./Separator.styles";
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";
import type { SeparatorProps } from "./Separator.types";

const styles = separatorSlots();

function Separator(inputProps: SeparatorProps) {
  const { className, orientation = "horizontal", ...props } = inputProps;
  const separatorPrimitiveClassName = cn(
    styles.separatorSeparatorPrimitive(),
    className,
  );
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={separatorPrimitiveClassName}
      {...props}
    />
  );
}

export { Separator };
