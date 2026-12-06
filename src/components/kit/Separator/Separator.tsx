"use client";
import { separatorSlots } from "./Separator.styles";
import type { FC } from "react";
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";
import type { SeparatorProps } from "./Separator.types";

const styles = separatorSlots();

const Separator: FC<SeparatorProps> = (inputProps) => {
  const { className, orientation = "horizontal", ...props } = inputProps;
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(styles.separatorSeparatorPrimitive(), className)}
      {...props}
    />
  );
};

export { Separator };
