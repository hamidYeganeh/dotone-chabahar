import { tv } from "tailwind-variants";

export const toggleGroupSlots = tv({
  slots: {
    toggleGroupToggleGroupPrimitive:
      "group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-[spacing=0]:data-[variant=outline]:rounded-theme-3xl data-vertical:flex-col data-vertical:items-stretch",
    toggleGroupItemTogglePrimitive:
      "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-theme-sm group-data-[spacing=0]/toggle-group:shadow-none focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pe-2.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:ps-2.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-s-theme-3xl group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-theme-3xl group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-e-theme-3xl group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-theme-3xl data-[state=on]:bg-muted group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-s-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
  },
});
