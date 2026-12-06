import { tv } from "tailwind-variants";

export const fieldControl = tv({
  base: [
    "h-12 rounded-theme-lg border border-(--field-border) bg-(--field-fill) px-theme-md py-theme-sm typography-body-sm/Medium text-(color:--field-text) outline-none placeholder:text-theme-neutral-400 disabled:cursor-not-allowed disabled:opacity-50",
    "[--field-fill:var(--color-theme-white-700)] [--field-border:var(--color-theme-white-950)] [--field-text:var(--color-theme-primary-500)]",
    "dark:[--field-fill:var(--muted)] dark:[--field-border:var(--border)] dark:[--field-text:var(--foreground)]",
    "data-[color=primary]:[--field-border:var(--foreground)]",
    "data-[color=success]:[--field-border:var(--color-theme-success)]",
    "data-[color=warning]:[--field-border:var(--color-theme-warning)]",
    "aria-invalid:[--field-border:var(--color-theme-error)] aria-invalid:[--field-fill:color-mix(in_srgb,var(--destructive)_8%,var(--background))] aria-invalid:[--field-text:var(--destructive)]",
    "has-aria-invalid:[--field-border:var(--color-theme-error)] has-aria-invalid:[--field-fill:color-mix(in_srgb,var(--destructive)_8%,var(--background))] has-aria-invalid:[--field-text:var(--destructive)]",
    "data-[color=error]:[--field-border:var(--color-theme-error)] data-[color=error]:[--field-fill:color-mix(in_srgb,var(--destructive)_8%,var(--background))] data-[color=error]:[--field-text:var(--destructive)]",
    "focus-within:border-[color-mix(in_srgb,var(--field-border)_60%,var(--foreground))]",
  ],
});
