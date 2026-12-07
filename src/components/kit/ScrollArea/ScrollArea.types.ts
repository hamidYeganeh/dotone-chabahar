import type { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

export type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
  renderViewport?: ScrollAreaPrimitive.Viewport.Props["render"];
};

export type ScrollBarProps = ScrollAreaPrimitive.Scrollbar.Props;
