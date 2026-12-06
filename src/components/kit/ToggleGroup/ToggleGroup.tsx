"use client";
import { toggleGroupSlots } from "./ToggleGroup.styles";
import type { FC } from "react";
import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "tailwind-variants";
import { cn } from "cn";
import { toggleVariants } from "@kit/Toggle";
import type {
  ToggleGroupProps,
  ToggleGroupItemProps,
} from "./ToggleGroup.types";

const styles = toggleGroupSlots();

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
});

const ToggleGroup: FC<ToggleGroupProps> = (inputProps) => {
  const {
    className,
    variant,
    size,
    spacing = 2,
    orientation = "horizontal",
    children,
    ...props
  } = inputProps;
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(styles.toggleGroupToggleGroupPrimitive(), className)}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
};

const ToggleGroupItem: FC<ToggleGroupItemProps> = (inputProps) => {
  const {
    className,
    children,
    variant = "default",
    size = "default",
    ...props
  } = inputProps;
  const context = React.useContext(ToggleGroupContext);

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        styles.toggleGroupItemTogglePrimitive(),
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
};

export { ToggleGroup, ToggleGroupItem };
