"use client";
import { scrollAreaSlots } from "./ScrollArea.styles";
import type { FC } from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { ScrollAreaProps, ScrollBarProps } from "./ScrollArea.types";

const styles = scrollAreaSlots();

const ScrollArea: FC<ScrollAreaProps> = (inputProps) => {
  const { className, children, ...props } = inputProps;
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn(styles.scrollAreaRoot(), className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className={styles.scrollAreaViewport()}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
};

const ScrollBar: FC<ScrollBarProps> = (inputProps) => {
  const { className, orientation = "vertical", ...props } = inputProps;
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(styles.scrollBarScrollbar(), className)}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={styles.scrollBarThumb()}
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
};

export { ScrollArea, ScrollBar };
