import { inputSlots } from "./Input.styles";
import { Input as InputPrimitive } from "@base-ui/react/input";

import type { InputProps } from "./Input.types";

const styles = inputSlots();

function Input(inputProps: InputProps) {
  const { className, type, color = "default", size, ...props } = inputProps;
  const inputPrimitiveClassName = styles.inputInputPrimitive({ className });
  return (
    <InputPrimitive
      type={type}
      data-color={color}
      size={size}
      data-slot="input"
      className={inputPrimitiveClassName}
      {...props}
      autoComplete="off"
    />
  );
}

export { Input };
