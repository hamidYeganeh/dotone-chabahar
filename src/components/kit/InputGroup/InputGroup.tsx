"use client";
import { inputGroupSlots } from "./InputGroup.styles";
import { cn } from "cn";
import { Button } from "@kit/Button";
import { Input } from "@kit/Input";
import { Textarea } from "@kit/Textarea";
import type {
  InputGroupProps,
  InputGroupAddonProps,
  InputGroupButtonProps,
  InputGroupTextProps,
  InputGroupInputProps,
  InputGroupTextareaProps,
} from "./InputGroup.types";
import {
  inputGroupAddonVariants,
  inputGroupButtonVariants,
} from "./InputGroup.styles";
const styles = inputGroupSlots();

function InputGroup(inputProps: InputGroupProps) {
  const { className, color = "default", ...props } = inputProps;
  const divClassName = styles.inputGroupDiv({ className });
  return (
    <div
      data-slot="input-group"
      data-color={color}
      role="group"
      className={divClassName}
      {...props}
    />
  );
}

function InputGroupAddon(inputProps: InputGroupAddonProps) {
  const { className, align = "inline-start", ...props } = inputProps;
  const divClassName = cn(inputGroupAddonVariants({ align }), className);
  function focusInput(e: React.MouseEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("button")) {
      return;
    }
    e.currentTarget.parentElement?.querySelector("input")?.focus();
  }
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={divClassName}
      onClick={focusInput}
      {...props}
    />
  );
}

function InputGroupButton(inputProps: InputGroupButtonProps) {
  const {
    className,
    type = "button",
    variant = "ghost",
    size = "xs",
    ...props
  } = inputProps;
  const buttonClassName = cn(inputGroupButtonVariants({ size }), className);
  return (
    <Button
      type={type}
      data-size={size}
      size={size}
      variant={variant}
      className={buttonClassName}
      {...props}
    />
  );
}

function InputGroupText(inputProps: InputGroupTextProps) {
  const { className, ...props } = inputProps;
  const spanClassName = cn(styles.inputGroupTextSpan(), className);
  return <span className={spanClassName} {...props} />;
}

function InputGroupInput(inputProps: InputGroupInputProps) {
  const { className, ...props } = inputProps;
  const inputClassName = cn(styles.inputGroupInputInput(), className);
  return (
    <Input
      data-slot="input-group-control"
      className={inputClassName}
      {...props}
    />
  );
}

function InputGroupTextarea(inputProps: InputGroupTextareaProps) {
  const { className, ...props } = inputProps;
  const textareaClassName = cn(styles.inputGroupTextareaTextarea(), className);
  return (
    <Textarea
      data-slot="input-group-control"
      className={textareaClassName}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
};
