"use client";
import { toastSlots } from "./Toast.styles";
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

function ToastProvider(props: ToastProviderProps) {
  return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal(props: ToastPortalProps) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
}

function ToastViewport(inputProps: ToastViewportProps) {
  const { className, ...props } = inputProps;
  const viewportClassName = cn(styles.toastViewportViewport(), className);
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={viewportClassName}
      {...props}
    />
  );
}

function Toast(inputProps: ToastProps) {
  const { className, ...props } = inputProps;
  const rootClassName = cn(styles.toastRoot(), className);
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={rootClassName}
      {...props}
    />
  );
}

function ToastContent(inputProps: ToastContentProps) {
  const { className, ...props } = inputProps;
  const contentClassName = cn(styles.toastContentContent(), className);
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={contentClassName}
      {...props}
    />
  );
}

function ToastTitle(inputProps: ToastTitleProps) {
  const { className, ...props } = inputProps;
  const titleClassName = cn(styles.toastTitleTitle(), className);
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={titleClassName}
      {...props}
    />
  );
}

function ToastDescription(inputProps: ToastDescriptionProps) {
  const { className, ...props } = inputProps;
  const descriptionClassName = cn(
    styles.toastDescriptionDescription(),
    className,
  );
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={descriptionClassName}
      {...props}
    />
  );
}

function ToastAction(inputProps: ToastActionProps) {
  const {
    className,
    render = <Button variant="outlined" size="sm" />,
    ...props
  } = inputProps;
  const actionClassName = cn(styles.toastActionAction(), className);
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={actionClassName}
      {...props}
    />
  );
}

function ToastClose(inputProps: ToastCloseProps) {
  const {
    className,
    children,
    render = <Button variant="ghost" size="sm" isIconOnly />,
    ...props
  } = inputProps;
  const closeClassName = cn(styles.toastCloseClose(), className);
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={closeClassName}
      {...props}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </ToastPrimitive.Close>
  );
}

function ToastIcon(props: ToastIconProps) {
  const { type } = props;
  const errorClasses = styles.toastIconOctagonXIcon();
  const loadingClasses = styles.toastIconLoader2Icon();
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
    icon = <OctagonXIcon className={errorClasses} aria-hidden="true" />;
  }

  if (type === "loading") {
    icon = <Loader2Icon className={loadingClasses} aria-hidden="true" />;
  }

  if (!icon) {
    return null;
  }

  const spanClassName = styles.toastIconSpan();
  return (
    <span data-slot="toast-icon" className={spanClassName}>
      {icon}
    </span>
  );
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager();

  const listClasses = styles.toastListDiv();
  function renderToast(toastItem: (typeof toasts)[number]) {
    return (
      <Toast key={toastItem.id} toast={toastItem}>
        <ToastContent>
          <ToastIcon type={toastItem.type} />
          <div className={listClasses}>
            <ToastTitle />
            <ToastDescription />
          </div>
          <ToastAction />
          <ToastClose />
        </ToastContent>
      </Toast>
    );
  }

  return toasts.map(renderToast);
}

function Toaster(inputProps: ToasterProps) {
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
}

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
