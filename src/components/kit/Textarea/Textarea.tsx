import { textareaSlots } from "./Textarea.styles";
import type { FC } from "react";
import { cn } from "cn";
import type { TextareaProps } from "./Textarea.types";

const styles = textareaSlots();

const Textarea: FC<TextareaProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <textarea
      data-slot="textarea"
      className={cn(styles.textareaTextarea(), className)}
      {...props}
    />
  );
};

export { Textarea };
