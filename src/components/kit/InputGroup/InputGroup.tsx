"use client";
import { inputGroupSlots } from "./InputGroup.styles";
import type { FC } from "react";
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

const InputGroup: FC<InputGroupProps> = (inputProps) => {
  const { className, color = "default", ...props } = inputProps;
  return (
    <div
      data-slot="input-group"
      data-color={color}
      role="group"
      className={styles.inputGroupDiv({ className })}
      {...props}
    />
  );
};

const InputGroupAddon: FC<InputGroupAddonProps> = (inputProps) => {
  const { className, align = "inline-start", ...props } = inputProps;
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return;
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      {...props}
    />
  );
};

const InputGroupButton: FC<InputGroupButtonProps> = (inputProps) => {
  const {
    className,
    type = "button",
    variant = "ghost",
    size = "xs",
    ...props
  } = inputProps;
  return (
    <Button
      type={type}
      data-size={size}
      size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
};

const InputGroupText: FC<InputGroupTextProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <span className={cn(styles.inputGroupTextSpan(), className)} {...props} />
  );
};

const InputGroupInput: FC<InputGroupInputProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <Input
      data-slot="input-group-control"
      className={cn(styles.inputGroupInputInput(), className)}
      {...props}
    />
  );
};

const InputGroupTextarea: FC<InputGroupTextareaProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(styles.inputGroupTextareaTextarea(), className)}
      {...props}
    />
  );
};

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
};
