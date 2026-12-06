"use client";
import { alertDialogSlots } from "./AlertDialog.styles";
import type { FC } from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { cn } from "cn";
import { Button } from "@kit/Button";
import type {
  AlertDialogProps,
  AlertDialogTriggerProps,
  AlertDialogPortalProps,
  AlertDialogOverlayProps,
  AlertDialogContentProps,
  AlertDialogHeaderProps,
  AlertDialogFooterProps,
  AlertDialogMediaProps,
  AlertDialogTitleProps,
  AlertDialogDescriptionProps,
  AlertDialogActionProps,
  AlertDialogCancelProps,
} from "./AlertDialog.types";

const styles = alertDialogSlots();

function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
}

function AlertDialogPortal(props: AlertDialogPortalProps) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  );
}

function AlertDialogOverlay(inputProps: AlertDialogOverlayProps) {
  const { className, ...props } = inputProps;
  const backdropClassName = cn(styles.alertDialogOverlayBackdrop(), className);
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className={backdropClassName}
      {...props}
    />
  );
}

function AlertDialogContent(inputProps: AlertDialogContentProps) {
  const { className, size = "default", ...props } = inputProps;
  const popupClassName = cn(styles.alertDialogContentPopup(), className);
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={size}
        className={popupClassName}
        {...props}
      />
    </AlertDialogPortal>
  );
}

function AlertDialogHeader(inputProps: AlertDialogHeaderProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.alertDialogHeaderDiv(), className);
  return (
    <div data-slot="alert-dialog-header" className={divClassName} {...props} />
  );
}

function AlertDialogFooter(inputProps: AlertDialogFooterProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.alertDialogFooterDiv(), className);
  return (
    <div data-slot="alert-dialog-footer" className={divClassName} {...props} />
  );
}

function AlertDialogMedia(inputProps: AlertDialogMediaProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.alertDialogMediaDiv(), className);
  return (
    <div data-slot="alert-dialog-media" className={divClassName} {...props} />
  );
}

function AlertDialogTitle(inputProps: AlertDialogTitleProps) {
  const { className, ...props } = inputProps;
  const titleClassName = cn(styles.alertDialogTitleTitle(), className);
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={titleClassName}
      {...props}
    />
  );
}

const AlertDialogDescription: FC<AlertDialogDescriptionProps> =
  function AlertDialogDescription(inputProps) {
    const { className, ...props } = inputProps;
    const descriptionClassName = cn(
      styles.alertDialogDescriptionDescription(),
      className,
    );
    return (
      <AlertDialogPrimitive.Description
        data-slot="alert-dialog-description"
        className={descriptionClassName}
        {...props}
      />
    );
  };

function AlertDialogAction(inputProps: AlertDialogActionProps) {
  const { className, ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-action"
      render={<Button className={className} {...props} />}
    />
  );
}

function AlertDialogCancel(inputProps: AlertDialogCancelProps) {
  const { className, variant = "outlined", size = "md", ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      className={className}
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
};
