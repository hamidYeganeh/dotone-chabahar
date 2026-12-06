import { emptySlots } from "./Empty.styles";
import type { FC } from "react";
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

const Empty: FC<EmptyProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="empty"
      className={cn(styles.emptyDiv(), className)}
      {...props}
    />
  );
};

const EmptyHeader: FC<EmptyHeaderProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="empty-header"
      className={cn(styles.emptyHeaderDiv(), className)}
      {...props}
    />
  );
};

const EmptyMedia: FC<EmptyMediaProps> = (inputProps) => {
  const { className, variant = "default", ...props } = inputProps;
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  );
};

const EmptyTitle: FC<EmptyTitleProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="empty-title"
      className={cn(styles.emptyTitleDiv(), className)}
      {...props}
    />
  );
};

const EmptyDescription: FC<EmptyDescriptionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="empty-description"
      className={cn(styles.emptyDescriptionDiv(), className)}
      {...props}
    />
  );
};

const EmptyContent: FC<EmptyContentProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="empty-content"
      className={cn(styles.emptyContentDiv(), className)}
      {...props}
    />
  );
};

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
};
