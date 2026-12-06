import { alertSlots } from "./Alert.styles";
import { cn } from "cn";
import type {
  AlertProps,
  AlertTitleProps,
  AlertDescriptionProps,
  AlertActionProps,
} from "./Alert.types";
import { alertVariants } from "./Alert.styles";
const styles = alertSlots();

function Alert(inputProps: AlertProps) {
  const { className, variant, ...props } = inputProps;
  const divClassName = cn(alertVariants({ variant }), className);
  return (
    <div data-slot="alert" role="alert" className={divClassName} {...props} />
  );
}

function AlertTitle(inputProps: AlertTitleProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.alertTitleDiv(), className);
  return <div data-slot="alert-title" className={divClassName} {...props} />;
}

function AlertDescription(inputProps: AlertDescriptionProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.alertDescriptionDiv(), className);
  return (
    <div data-slot="alert-description" className={divClassName} {...props} />
  );
}

function AlertAction(inputProps: AlertActionProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.alertActionDiv(), className);
  return <div data-slot="alert-action" className={divClassName} {...props} />;
}

export { Alert, AlertTitle, AlertDescription, AlertAction };
