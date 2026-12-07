import { tv } from "tailwind-variants";
import { fieldControl } from "../Field/FieldControl.styles";
export const datePickerStyles = tv({
  slots: {
    trigger: fieldControl({
      class:
        "flex w-full items-center justify-between gap-theme-xs text-start data-[popup-open]:border-ring [&>svg]:size-5",
    }),
    label: "truncate data-[empty=true]:text-muted-foreground",
    popup:
      "max-w-(--available-width) rounded-theme-3xl bg-popover p-theme-sm text-popover-foreground shadow-level-3 ring-1 ring-border",
    positioner: "z-50",
  },
})();

const calendar = tv({
  slots: {
    root: "relative font-sans typography-body-sm text-popover-foreground",
    nav: "pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-between rtl:[&_svg]:rotate-180",
    navButton:
      "pointer-events-auto grid size-theme-xl place-items-center rounded-theme-lg bg-muted text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
    caption:
      "flex h-theme-xl items-center justify-center px-theme-xl typography-body-md/Medium",
    grid: "mt-theme-sm border-separate border-spacing-0 border-t border-border pt-theme-2xs",
    weekday: "h-theme-xl text-center typography-body-xs text-muted-foreground",
    day: "group/day p-0 text-center",
    button:
      "relative grid size-[calc(var(--spacing-theme-xl)+var(--spacing-theme-xs))] place-items-center rounded-theme-lg typography-body-sm/Medium tabular-nums transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-ring group-aria-selected/day:bg-primary group-aria-selected/day:text-primary-foreground",
    today:
      "[&_button]:after:absolute [&_button]:after:bottom-theme-2xs [&_button]:after:size-theme-2xs [&_button]:after:rounded-full [&_button]:after:bg-current",
  },
})();
export const calendarClassNames = {
  root: calendar.root(),
  nav: calendar.nav(),
  button_previous: calendar.navButton(),
  button_next: calendar.navButton(),
  chevron: "size-theme-md fill-current",
  dropdowns: "flex items-center justify-center gap-theme-xs",
  dropdown_root: "relative inline-flex rounded-theme-md bg-muted",
  dropdown: "absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0",
  caption_label: "inline-flex items-center justify-center gap-1 px-2 py-1",
  month_caption: calendar.caption(),
  month_grid: calendar.grid(),
  weekday: calendar.weekday(),
  day: calendar.day(),
  day_button: calendar.button(),
  today: calendar.today(),
};
