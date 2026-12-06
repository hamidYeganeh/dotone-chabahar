"use client";
import { Input, type InputProps } from "@kit/Input";

export function DatePicker(props: Omit<InputProps, "type">) {
  return <Input {...props} type="date" />;
}
