import { tv } from "tailwind-variants";

export const alertDialogSlots = tv({
  slots: {
    alertDialogOverlayBackdrop:
      "fixed inset-0 isolate z-50 bg-theme-primary/30 data-open:duration-(--motion-fast) data-closed:duration-(--motion-quick) ease-(--motion-surface-ease) motion-reduce:animate-none supports-backdrop-filter:backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
    alertDialogContentPopup:
      "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-theme-lg rounded-theme-4xl bg-popover p-theme-lg text-popover-foreground shadow-xl ring-1 ring-foreground/5 data-open:duration-(--motion-fast) data-closed:duration-(--motion-quick) ease-(--motion-surface-ease) motion-reduce:animate-none outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-md dark:ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
    alertDialogHeaderDiv:
      "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-theme-lg sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-start sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
    alertDialogFooterDiv:
      "flex flex-col-reverse gap-theme-xs group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
    alertDialogMediaDiv:
      "mb-theme-xs inline-flex size-16 items-center justify-center rounded-full bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-8",
    alertDialogTitleTitle:
      "typography-body-lg/Medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
    alertDialogDescriptionDescription:
      "typography-body-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
  },
});
