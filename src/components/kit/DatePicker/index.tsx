"use client";
import { Popover } from "@base-ui/react/popover";
import { DayPicker } from "react-day-picker/persian";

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
};
export function DatePicker({
  value,
  defaultValue,
  onChange,
  name,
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
