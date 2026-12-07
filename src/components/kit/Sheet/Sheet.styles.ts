import { tv } from "tailwind-variants";

export const sheetSlots = tv({
  slots: {
    sheetOverlayBackdrop:
      "fixed inset-0 z-50 bg-theme-primary/30 transition-opacity duration-(--motion-quick) motion-reduce:transition-none data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-sm",
    sheetContentPopup:
      "fixed z-50 flex flex-col bg-popover bg-clip-padding typography-body-sm text-popover-foreground shadow-xl transition-[translate,opacity] duration-(--motion-panel-open) ease-(--motion-surface-ease) data-ending-style:duration-(--motion-panel-close) motion-reduce:transition-none data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
    sheetContentButton: "absolute top-4 end-4 bg-secondary",
    sheetContentSpan: "sr-only",
    sheetHeaderDiv: "flex flex-col gap-1.5 p-theme-lg",
    sheetFooterDiv: "mt-auto flex flex-col gap-theme-xs p-theme-lg",
    sheetTitleTitle: "typography-body-md/Medium text-foreground",
    sheetDescriptionDescription: "typography-body-sm text-muted-foreground",
  },
});
