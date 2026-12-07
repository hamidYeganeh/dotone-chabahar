import { fieldControl } from "../Field/FieldControl.styles";
import { tv } from "tailwind-variants";

export const selectSlots = tv({
  slots: {
    selectGroupGroup: "scroll-my-1.5 p-1.5",
    selectValueValue: "flex flex-1 text-start",
    selectTriggerTrigger: fieldControl({
      class:
        "flex w-full items-center justify-between gap-theme-xs text-start data-[size=sm]:h-8 data-[size=sm]:py-theme-2xs [&_svg]:size-5",
    }),
    selectTriggerChevronDownIcon: "pointer-events-none size-5",
    selectContentPositioner: "isolate z-50",
    selectContentPopup:
      "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-theme-3xl bg-popover text-popover-foreground shadow-level-3 ring-1 ring-foreground/5 data-open:duration-(--motion-fast) data-closed:duration-(--motion-quick) ease-(--motion-surface-ease) motion-reduce:animate-none data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 dark:ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
    selectLabelGroupLabel:
      "px-theme-sm py-2.5 typography-body-xs text-muted-foreground",
    selectItemItem:
      "relative flex w-full cursor-default items-center gap-2.5 rounded-theme-2xl py-theme-xs pe-theme-xl ps-theme-sm typography-body-sm/Medium outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-theme-xs",
    selectItemItemText: "flex flex-1 shrink-0 gap-theme-xs whitespace-nowrap",
    selectItemSpan:
      "pointer-events-none absolute end-2 flex size-4 items-center justify-center",
    selectItemCheckIcon: "pointer-events-none",
    selectSeparatorSeparator:
      "pointer-events-none -mx-1.5 my-1.5 h-px bg-border",
    selectScrollUpButtonScrollUpArrow:
      "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-theme-2xs [&_svg:not([class*='size-'])]:size-4",
    selectScrollDownButtonScrollDownArrow:
      "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-theme-2xs [&_svg:not([class*='size-'])]:size-4",
  },
});
