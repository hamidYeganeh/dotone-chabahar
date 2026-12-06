import { alertSlots } from "./Alert.styles";
import type { FC } from "react";
import { cn } from "cn";
import type {
  AlertProps,
  AlertTitleProps,
  AlertDescriptionProps,
  AlertActionProps,
} from "./Alert.types";
import { alertVariants } from "./Alert.styles";
const styles = alertSlots();

const Alert: FC<AlertProps> = (inputProps) => {
  const { className, variant, ...props } = inputProps;
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
};

const AlertTitle: FC<AlertTitleProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="alert-title"
      className={cn(styles.alertTitleDiv(), className)}
      {...props}
    />
  );
};

const AlertDescription: FC<AlertDescriptionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="alert-description"
      className={cn(styles.alertDescriptionDiv(), className)}
      {...props}
    />
  );
};

const AlertAction: FC<AlertActionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="alert-action"
      className={cn(styles.alertActionDiv(), className)}
      {...props}
    />
  );
};

export { Alert, AlertTitle, AlertDescription, AlertAction };
