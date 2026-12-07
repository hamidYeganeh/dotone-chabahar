"use client";
import { scrollAreaSlots } from "./ScrollArea.styles";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { ScrollAreaProps, ScrollBarProps } from "./ScrollArea.types";

const styles = scrollAreaSlots();

function ScrollArea(inputProps: ScrollAreaProps) {
  const { className, children, renderViewport, ...props } = inputProps;
  const rootClassName = cn(styles.scrollAreaRoot(), className);
  const viewportClassName = styles.scrollAreaViewport();
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={rootClassName}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        render={renderViewport}
        className={viewportClassName}
      >
        <ScrollAreaPrimitive.Content>{children}</ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar(inputProps: ScrollBarProps) {
  const { className, orientation = "vertical", ...props } = inputProps;
  const scrollbarClassName = cn(styles.scrollBarScrollbar(), className);
  const thumbClassName = styles.scrollBarThumb();
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={scrollbarClassName}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className={thumbClassName}
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollBar };
