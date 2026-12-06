import { fieldStyles } from "./Field.styles";
const styles = fieldStyles();
import type { ComponentProps } from "react";

export function FieldGroup({ className, ...props }: ComponentProps<"div">) {
  const divClassName = styles.group({ className });
  return <div data-slot="field-group" className={divClassName} {...props} />;
}

export function Field({ className, ...props }: ComponentProps<"div">) {
  const divClassName = styles.field({ className });
  return (
    <div role="group" data-slot="field" className={divClassName} {...props} />
  );
}

export function FieldLabel({ className, ...props }: ComponentProps<"label">) {
  const labelClassName = styles.label({ className });
  return (
    <label data-slot="field-label" className={labelClassName} {...props} />
  );
}

export function FieldError({ className, ...props }: ComponentProps<"p">) {
  const pClassName = styles.error({ className });
  return (
    <p role="alert" data-slot="field-error" className={pClassName} {...props} />
  );
}
