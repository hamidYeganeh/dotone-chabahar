"use client";
import { FieldGroup, Field, FieldLabel } from "@kit/Field";
import { Input } from "@kit/Input";
import { Label } from "@kit/Label";
import { SearchInput } from "@kit/SearchInput";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@kit/InputGroup";
import { DatePicker } from "@kit/DatePicker";
import { Textarea } from "@kit/Textarea";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@kit/InputOTP";
import { Checkbox } from "@kit/Checkbox";
import { Switch } from "@kit/Switch";
export function FormExamples() {
  return (
    <div className="grid gap-theme-md">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="demo-name">نام مسافر</FieldLabel>
          <Input id="demo-name" placeholder="نام و نام خانوادگی" />
        </Field>
        <Field>
          <Label htmlFor="demo-search">جستجوی مسیر</Label>
          <SearchInput id="demo-search" />
        </Field>
        <Field>
          <FieldLabel htmlFor="demo-price">هزینه سفر</FieldLabel>
          <InputGroup>
            <InputGroupInput id="demo-price" inputMode="numeric" />
            <InputGroupAddon>تومان</InputGroupAddon>
          </InputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="demo-date">تاریخ سفر</FieldLabel>
          <DatePicker id="demo-date" />
        </Field>
        <Field>
          <FieldLabel htmlFor="demo-note">یادداشت</FieldLabel>
          <Textarea id="demo-note" />
        </Field>
        <Field>
          <FieldLabel htmlFor="demo-otp">کد تأیید</FieldLabel>
          <InputOTP id="demo-otp" maxLength={4}>
            <InputOTPGroup dir="ltr">
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
        <Label>
          <Checkbox /> سفر رفت و برگشت
        </Label>
        <Label>
          <Switch /> یادآور سفر
        </Label>
      </FieldGroup>
    </div>
  );
}
