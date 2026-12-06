import { inputSlots } from "./Input.styles";
import type { FC } from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import type { InputProps } from "./Input.types";

const styles = inputSlots();

const Input: FC<InputProps> = (inputProps) => {
  const { className, type, ...props } = inputProps;
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(styles.inputInputPrimitive(), className)}
      {...props}
    />
  );
};

export { Input };
