import type * as React from "react";
import type { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { Button } from "@kit/Button";

export type AlertDialogProps = AlertDialogPrimitive.Root.Props;

export type AlertDialogTriggerProps = AlertDialogPrimitive.Trigger.Props;

export type AlertDialogPortalProps = AlertDialogPrimitive.Portal.Props;

export type AlertDialogOverlayProps = AlertDialogPrimitive.Backdrop.Props;

export type AlertDialogContentProps = AlertDialogPrimitive.Popup.Props & {
  size?: "default" | "sm";
};

export type AlertDialogHeaderProps = React.ComponentProps<"div">;

export type AlertDialogFooterProps = React.ComponentProps<"div">;

export type AlertDialogMediaProps = React.ComponentProps<"div">;

export type AlertDialogTitleProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Title
>;

export type AlertDialogDescriptionProps = React.ComponentProps<
  typeof AlertDialogPrimitive.Description
>;

export type AlertDialogActionProps = React.ComponentProps<typeof Button>;

export type AlertDialogCancelProps = AlertDialogPrimitive.Close.Props &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">;
