"use client";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@kit/Sheet";
import { Popover } from "@base-ui/react/popover";
import { DayPicker } from "react-day-picker/persian";

import { birthdayCaption } from "./BirthdayCaption";
import { CalendarIcon } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { useDirection } from "@kit/Direction";
import { useLocale, useTranslations } from "next-intl";
import {
  datePickerStyles as styles,
  calendarClassNames,
} from "./DatePicker.styles";

type DatePickerProps = Omit<
  ComponentProps<"button">,
  "value" | "defaultValue" | "onChange" | "name"
> & {
  value?: Date;
  defaultValue?: Date;
  onChange?: (value: Date) => void;
  name?: string;
  birthday?: boolean;
};
export function DatePicker({
  value,
  defaultValue,
  onChange,
  name,
  birthday,
  disabled,
  className,
  ...props
}: DatePickerProps) {
  const [local, setLocal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const date = value ?? local;
  const locale = useLocale();
  const t = useTranslations("Common.datePicker");
  const dir = useDirection();
  const label = date
    ? new Intl.DateTimeFormat(locale, {
        calendar: "persian",
        dateStyle: "long",
      }).format(date)
    : t("placeholder");
  const trigger = styles.trigger({ className }),
    popup = styles.popup(),
    positioner = styles.positioner();
  const labelClassName = styles.label();
  const formValue = date
    ? [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-")
    : "";
  function select(day: Date) {
    if (value === undefined) setLocal(day);
    onChange?.(day);
    setOpen(false);
  }
  if (birthday)
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          {...props}
          type="button"
          disabled={disabled}
          className={trigger}
        >
          <span className={labelClassName} data-empty={!date}>
            {label}
          </span>
          <CalendarIcon aria-hidden />
        </SheetTrigger>
        <SheetContent
          side="bottom"
          dir={dir}
          className="mx-auto max-h-[85dvh] max-w-xl items-center gap-theme-sm overflow-y-auto rounded-t-theme-2xl p-theme-md pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <SheetTitle>تاریخ تولد</SheetTitle>
          <DayPicker
            classNames={calendarClassNames}
            mode="single"
            required
            dir={dir}
            captionLayout="dropdown"
            components={birthdayCaption}
            startMonth={new Date(1900, 0)}
            endMonth={new Date()}
            disabled={{ after: new Date() }}
            defaultMonth={date}
            selected={date}
            onSelect={select}
          />
        </SheetContent>
      </Sheet>
    );
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      {name && (
        <input
          type="hidden"
          name={name}
          value={formValue}
          disabled={disabled}
        />
      )}
      <Popover.Trigger
        {...props}
        type="button"
        disabled={disabled}
        className={trigger}
      >
        <span className={labelClassName} data-empty={!date}>
          {label}
        </span>
        <CalendarIcon aria-hidden />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align="start" sideOffset={4} className={positioner}>
          <Popover.Popup className={popup} dir={dir}>
            <DayPicker
              classNames={calendarClassNames}
              mode="single"
              required
              dir={dir}
              autoFocus
              captionLayout={birthday ? "dropdown" : undefined}
              startMonth={birthday ? new Date(1900, 0) : undefined}
              endMonth={birthday ? new Date() : undefined}
              disabled={birthday ? { after: new Date() } : undefined}
              defaultMonth={date}
              selected={date}
              onSelect={select}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
