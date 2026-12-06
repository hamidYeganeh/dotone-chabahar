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

const AlertDialog: FC<AlertDialogProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
};

const AlertDialogTrigger: FC<AlertDialogTriggerProps> = (inputProps) => {
  const { ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
};

const AlertDialogPortal: FC<AlertDialogPortalProps> = (inputProps) => {
  const { ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  );
};

const AlertDialogOverlay: FC<AlertDialogOverlayProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className={cn(styles.alertDialogOverlayBackdrop(), className)}
      {...props}
    />
  );
};

const AlertDialogContent: FC<AlertDialogContentProps> = (inputProps) => {
  const { className, size = "default", ...props } = inputProps;
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={size}
        className={cn(styles.alertDialogContentPopup(), className)}
        {...props}
      />
    </AlertDialogPortal>
  );
};

const AlertDialogHeader: FC<AlertDialogHeaderProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(styles.alertDialogHeaderDiv(), className)}
      {...props}
    />
  );
};

const AlertDialogFooter: FC<AlertDialogFooterProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(styles.alertDialogFooterDiv(), className)}
      {...props}
    />
  );
};

const AlertDialogMedia: FC<AlertDialogMediaProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(styles.alertDialogMediaDiv(), className)}
      {...props}
    />
  );
};

const AlertDialogTitle: FC<AlertDialogTitleProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(styles.alertDialogTitleTitle(), className)}
      {...props}
    />
  );
};

const AlertDialogDescription: FC<AlertDialogDescriptionProps> = (
  inputProps,
) => {
  const { className, ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(styles.alertDialogDescriptionDescription(), className)}
      {...props}
    />
  );
};

const AlertDialogAction: FC<AlertDialogActionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <Button
      data-slot="alert-dialog-action"
      className={cn(className)}
      {...props}
    />
  );
};

const AlertDialogCancel: FC<AlertDialogCancelProps> = (inputProps) => {
  const { className, variant = "outlined", size = "md", ...props } = inputProps;
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      className={cn(className)}
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  );
};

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
