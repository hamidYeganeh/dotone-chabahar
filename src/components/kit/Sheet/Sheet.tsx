"use client";
import { sheetSlots } from "./Sheet.styles";
import type { FC } from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import { Button } from "@kit/Button";
import { XIcon } from "lucide-react";
import type {
  SheetProps,
  SheetTriggerProps,
  SheetCloseProps,
  SheetPortalProps,
  SheetOverlayProps,
  SheetContentProps,
  SheetHeaderProps,
  SheetFooterProps,
  SheetTitleProps,
  SheetDescriptionProps,
} from "./Sheet.types";

const styles = sheetSlots();

const Sheet: FC<SheetProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
};

const SheetTrigger: FC<SheetTriggerProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
};

const SheetClose: FC<SheetCloseProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
};

const SheetPortal: FC<SheetPortalProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
};

const SheetOverlay: FC<SheetOverlayProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(styles.sheetOverlayBackdrop(), className)}
      {...props}
    />
  );
};

const SheetContent: FC<SheetContentProps> = (inputProps) => {
  const {
    className,
    children,
    side = "right",
    showCloseButton = true,
    ...props
  } = inputProps;
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(styles.sheetContentPopup(), className)}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className={styles.sheetContentButton()}
                size="sm"
                isIconOnly
              />
            }
          >
            <XIcon />
            <span className={styles.sheetContentSpan()}>Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  );
};

const SheetHeader: FC<SheetHeaderProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="sheet-header"
      className={cn(styles.sheetHeaderDiv(), className)}
      {...props}
    />
  );
};

const SheetFooter: FC<SheetFooterProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="sheet-footer"
      className={cn(styles.sheetFooterDiv(), className)}
      {...props}
    />
  );
};

const SheetTitle: FC<SheetTitleProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(styles.sheetTitleTitle(), className)}
      {...props}
    />
  );
};

const SheetDescription: FC<SheetDescriptionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn(styles.sheetDescriptionDescription(), className)}
      {...props}
    />
  );
};

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
