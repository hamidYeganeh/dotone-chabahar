"use client";
import { toastSlots } from "./Toast.styles";
import type { FC, PropsWithChildren } from "react";
import * as React from "react";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { cn } from "cn";
import { Button } from "@kit/Button";
import {
  XIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";
import type {
  ToastProviderProps,
  ToastPortalProps,
  ToastViewportProps,
  ToastProps,
  ToastContentProps,
  ToastTitleProps,
  ToastDescriptionProps,
  ToastActionProps,
  ToastCloseProps,
  ToastIconProps,
  ToasterProps,
} from "./Toast.types";

const styles = toastSlots();

const toast = ToastPrimitive.createToastManager();

const ToastProvider: FC<ToastProviderProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <ToastPrimitive.Provider {...props} />;
};

const ToastPortal: FC<ToastPortalProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
};

const ToastViewport: FC<ToastViewportProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(styles.toastViewportViewport(), className)}
      {...props}
    />
  );
};

const Toast: FC<ToastProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(styles.toastRoot(), className)}
      {...props}
    />
  );
};

const ToastContent: FC<ToastContentProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(styles.toastContentContent(), className)}
      {...props}
    />
  );
};

const ToastTitle: FC<ToastTitleProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn(styles.toastTitleTitle(), className)}
      {...props}
    />
  );
};

const ToastDescription: FC<ToastDescriptionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn(styles.toastDescriptionDescription(), className)}
      {...props}
    />
  );
};

const ToastAction: FC<ToastActionProps> = (inputProps) => {
  const {
    className,
    render = <Button variant="outlined" size="sm" />,
    ...props
  } = inputProps;
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn(styles.toastActionAction(), className)}
      {...props}
    />
  );
};

const ToastClose: FC<ToastCloseProps> = (inputProps) => {
  const {
    className,
    children,
    render = <Button variant="ghost" size="sm" isIconOnly />,
    ...props
  } = inputProps;
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn(styles.toastCloseClose(), className)}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastPrimitive.Close>
  );
};

const ToastIcon: FC<ToastIconProps> = (props) => {
  const { type } = props;
  let icon: React.ReactNode = null;

  if (type === "success") {
    icon = <CircleCheckIcon aria-hidden="true" />;
  }

  if (type === "info") {
    icon = <InfoIcon aria-hidden="true" />;
  }

  if (type === "warning") {
    icon = <TriangleAlertIcon aria-hidden="true" />;
  }

  if (type === "error") {
    icon = (
      <OctagonXIcon
        className={styles.toastIconOctagonXIcon()}
        aria-hidden="true"
      />
    );
  }

  if (type === "loading") {
    icon = (
      <Loader2Icon
        className={styles.toastIconLoader2Icon()}
        aria-hidden="true"
      />
    );
  }

  if (!icon) {
    return null;
  }

  return (
    <span data-slot="toast-icon" className={styles.toastIconSpan()}>
      {icon}
    </span>
  );
};

const ToastList: FC<PropsWithChildren> = () => {
  const { toasts } = ToastPrimitive.useToastManager();

  return toasts.map((toastItem) => (
    <Toast key={toastItem.id} toast={toastItem}>
      <ToastContent>
        <ToastIcon type={toastItem.type} />
        <div className={styles.toastListDiv()}>
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  ));
};

const Toaster: FC<ToasterProps> = (inputProps) => {
  const { children, toastManager = toast, ...props } = inputProps;
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
};

const createToastManager = ToastPrimitive.createToastManager;
const useToastManager = ToastPrimitive.useToastManager;

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
};
