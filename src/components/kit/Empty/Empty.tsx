import { emptySlots } from "./Empty.styles";
import { cn } from "cn";
import type {
  EmptyProps,
  EmptyHeaderProps,
  EmptyMediaProps,
  EmptyTitleProps,
  EmptyDescriptionProps,
  EmptyContentProps,
} from "./Empty.types";
import { emptyMediaVariants } from "./Empty.styles";
const styles = emptySlots();

function Empty(inputProps: EmptyProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.emptyDiv(), className);
  return <div data-slot="empty" className={divClassName} {...props} />;
}

function EmptyHeader(inputProps: EmptyHeaderProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.emptyHeaderDiv(), className);
  return <div data-slot="empty-header" className={divClassName} {...props} />;
}

function EmptyMedia(inputProps: EmptyMediaProps) {
  const { className, variant = "default", ...props } = inputProps;
  const divClassName = cn(emptyMediaVariants({ variant, className }));
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={divClassName}
      {...props}
    />
  );
}

function EmptyTitle(inputProps: EmptyTitleProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.emptyTitleDiv(), className);
  return <div data-slot="empty-title" className={divClassName} {...props} />;
}

function EmptyDescription(inputProps: EmptyDescriptionProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.emptyDescriptionDiv(), className);
  return (
    <div data-slot="empty-description" className={divClassName} {...props} />
  );
}

function EmptyContent(inputProps: EmptyContentProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.emptyContentDiv(), className);
  return <div data-slot="empty-content" className={divClassName} {...props} />;
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
};
