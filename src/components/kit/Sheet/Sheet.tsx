"use client";
import { sheetSlots } from "./Sheet.styles";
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

function Sheet(props: SheetProps) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(props: SheetTriggerProps) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: SheetCloseProps) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal(props: SheetPortalProps) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay(inputProps: SheetOverlayProps) {
  const { className, ...props } = inputProps;
  const backdropClassName = cn(styles.sheetOverlayBackdrop(), className);
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={backdropClassName}
      {...props}
    />
  );
}

function SheetContent(inputProps: SheetContentProps) {
  const {
    className,
    children,
    side = "right",
    showCloseButton = true,
    ...props
  } = inputProps;
  const popupClassName = cn(styles.sheetContentPopup(), className);
  const buttonClassName = styles.sheetContentButton();
  const spanClassName = styles.sheetContentSpan();
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={popupClassName}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className={buttonClassName}
                size="sm"
                isIconOnly
              />
            }
          >
            <XIcon />
            <span className={spanClassName}>Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  );
}

function SheetHeader(inputProps: SheetHeaderProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.sheetHeaderDiv(), className);
  return <div data-slot="sheet-header" className={divClassName} {...props} />;
}

function SheetFooter(inputProps: SheetFooterProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.sheetFooterDiv(), className);
  return <div data-slot="sheet-footer" className={divClassName} {...props} />;
}

function SheetTitle(inputProps: SheetTitleProps) {
  const { className, ...props } = inputProps;
  const titleClassName = cn(styles.sheetTitleTitle(), className);
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={titleClassName}
      {...props}
    />
  );
}

function SheetDescription(inputProps: SheetDescriptionProps) {
  const { className, ...props } = inputProps;
  const descriptionClassName = cn(
    styles.sheetDescriptionDescription(),
    className,
  );
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={descriptionClassName}
      {...props}
    />
  );
}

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
