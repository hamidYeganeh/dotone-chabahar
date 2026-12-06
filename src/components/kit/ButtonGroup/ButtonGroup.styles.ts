import { tv } from "tailwind-variants";

export const buttonGroupVariants = tv({
  base: "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-theme-xs has-[>[data-variant=outlined]]:*:data-[slot=input-group]:border-border has-[>[data-variant=outlined]]:*:data-[slot=select-trigger]:border-border has-[>[data-variant=outlined]]:[&>[data-slot=input-group]:has(:focus-visible)]:border-ring has-[>[data-variant=outlined]]:[&>[data-slot=select-trigger]:focus-visible]:border-ring has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-e-theme-4xl [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1 has-[>[data-variant=outlined]]:[&>input]:border-border has-[>[data-variant=outlined]]:[&>input:focus-visible]:border-ring",
  variants: {
    orientation: {
      horizontal:
        "*:data-slot:rounded-e-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-e-theme-4xl! [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0",
      vertical:
        "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-theme-4xl! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
  },
});

export const buttonGroupSlots = tv({
  slots: {
    buttonGroupSeparatorSeparator:
      "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
  },
});

export const buttonGroupTextStyles = tv({
  base: "flex items-center gap-theme-xs rounded-theme-4xl border bg-muted px-2.5 typography-body-sm/Medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
});
