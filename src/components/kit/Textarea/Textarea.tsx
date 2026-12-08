import { textareaSlots } from "./Textarea.styles";

import type { TextareaProps } from "./Textarea.types";

const styles = textareaSlots();

function Textarea(inputProps: TextareaProps) {
  const { className, ...props } = inputProps;
  const textareaClassName = styles.textareaTextarea({ className });
  return (
    <textarea
      data-slot="textarea"
      className={textareaClassName}
      {...props}
      autoComplete="off"
    />
  );
}

export { Textarea };
