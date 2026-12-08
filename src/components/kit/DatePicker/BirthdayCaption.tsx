import type { DropdownProps } from "react-day-picker";
import { useDayPicker } from "react-day-picker";
import { getDateLib } from "react-day-picker/persian";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@kit/Select";

const dates = getDateLib();

function BirthdaySelect({
  options = [],
  value,
  disabled,
  field,
  "aria-label": label,
}: DropdownProps & { field: "month" | "year" }) {
  const { months, goToMonth } = useDayPicker();
  const current = months[0].date;
  return (
    <Select
      value={Number(value)}
      disabled={disabled}
      onValueChange={(next) => {
        if (next !== null)
          goToMonth(
            field === "month"
              ? dates.setMonth(current, next)
              : dates.setYear(current, next),
          );
      }}
    >
      <SelectTrigger aria-label={label}>
        {options.find((option) => option.value === Number(value))?.label}
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export const birthdayCaption = {
  MonthsDropdown: (props: DropdownProps) => (
    <BirthdaySelect {...props} field="month" />
  ),
  YearsDropdown: (props: DropdownProps) => (
    <BirthdaySelect {...props} field="year" />
  ),
};
