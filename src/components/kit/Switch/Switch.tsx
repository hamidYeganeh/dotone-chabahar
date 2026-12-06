"use client";
import { switchSlots } from "./Switch.styles";
import type { FC } from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";
import type { SwitchProps } from "./Switch.types";

const styles = switchSlots();

const Switch: FC<SwitchProps> = (inputProps) => {
  const { className, size = "default", ...props } = inputProps;
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(styles.switchRoot(), className)}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={styles.switchThumb()}
      />
    </SwitchPrimitive.Root>
  );
};

export { Switch };
