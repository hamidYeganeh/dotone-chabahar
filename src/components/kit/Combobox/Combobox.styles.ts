import { tv } from "tailwind-variants";

export const comboboxSlots = tv({
  slots: {
    comboboxTriggerTrigger: "[&_svg:not([class*='size-'])]:size-4",
    comboboxTriggerChevronDownIcon:
      "pointer-events-none size-4 text-muted-foreground",
    comboboxClearXIcon: "pointer-events-none",
    comboboxInputInputGroup: "w-auto",
    comboboxInputInputGroupButton:
      "group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent",
    comboboxContentPositioner: "isolate z-50",
    comboboxContentPopup:
      "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-theme-3xl bg-popover text-popover-foreground shadow-level-3 ring-1 ring-foreground/5 data-open:duration-(--motion-fast) data-closed:duration-(--motion-quick) ease-(--motion-surface-ease) motion-reduce:animate-none data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1.5 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/50 *:data-[slot=input-group]:shadow-none dark:ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
    comboboxListList:
      "no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 data-empty:p-0",
    comboboxItemItem:
      "relative flex w-full cursor-default items-center gap-2.5 rounded-theme-2xl py-theme-xs pe-theme-xl ps-theme-sm typography-body-sm/Medium outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    comboboxItemSpan:
      "pointer-events-none absolute end-2 flex size-4 items-center justify-center",
    comboboxItemCheckIcon: "pointer-events-none",
    comboboxLabelGroupLabel:
      "px-theme-sm py-2.5 typography-body-xs text-muted-foreground",
    comboboxEmptyEmpty:
      "hidden w-full justify-center py-theme-xs text-center typography-body-sm text-muted-foreground group-data-empty/combobox-content:flex",
    comboboxSeparatorSeparator: "-mx-1.5 my-1.5 h-px bg-border",
    comboboxChipsChips:
      "flex min-h-9 flex-wrap items-center gap-1.5 rounded-theme-3xl border border-transparent bg-input/50 bg-clip-padding px-theme-sm py-1.5 typography-body-sm transition-[color,box-shadow,background-color] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1.5 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40",
    comboboxChipChip:
      "flex h-[calc(--spacing(5.5))] w-fit items-center justify-center gap-theme-2xs rounded-theme-3xl bg-input px-theme-xs typography-body-xs/Medium whitespace-nowrap text-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pe-0 dark:bg-input/60",
    comboboxChipChipRemove: "-ms-theme-2xs opacity-50 hover:opacity-100",
    comboboxChipXIcon: "pointer-events-none",
    comboboxChipsInputInput: "min-w-16 flex-1 outline-none",
  },
});
