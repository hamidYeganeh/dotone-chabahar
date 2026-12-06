"use client";
import { switchSlots } from "./Switch.styles";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";
import type { SwitchProps } from "./Switch.types";

const styles = switchSlots();

function Switch(inputProps: SwitchProps) {
  const { className, size = "default", ...props } = inputProps;
  const rootClassName = cn(styles.switchRoot(), className);
  const thumbClassName = styles.switchThumb();
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={rootClassName}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={thumbClassName}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
