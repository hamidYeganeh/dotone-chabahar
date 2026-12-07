"use client";
import type { ReactNode } from "react";
import { Search } from "lucide-react";
import type { InputProps } from "@kit/Input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@kit/InputGroup";

export function SearchInput({
  color = "default",
  startIcon,
  className,
  ...props
}: InputProps & { startIcon?: ReactNode }) {
  return (
    <InputGroup color={color} className={className}>
      {startIcon && (
        <InputGroupAddon aria-hidden="true">{startIcon}</InputGroupAddon>
      )}
      <InputGroupInput
        {...props}
        type="search"
        className="[&::-webkit-search-cancel-button]:appearance-none"
      />
      <InputGroupAddon align="inline-end" aria-hidden="true">
        <Search />
      </InputGroupAddon>
    </InputGroup>
  );
}
