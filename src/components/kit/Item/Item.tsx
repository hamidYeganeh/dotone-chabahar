import { itemSlots } from "./Item.styles";
import type { FC } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import { Separator } from "@kit/Separator";
import type {
  ItemGroupProps,
  ItemSeparatorProps,
  ItemProps,
  ItemMediaProps,
  ItemContentProps,
  ItemTitleProps,
  ItemDescriptionProps,
  ItemActionsProps,
  ItemHeaderProps,
  ItemFooterProps,
} from "./Item.types";
import { itemVariants, itemMediaVariants } from "./Item.styles";
const styles = itemSlots();

const ItemGroup: FC<ItemGroupProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(styles.itemGroupDiv(), className)}
      {...props}
    />
  );
};

const ItemSeparator: FC<ItemSeparatorProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn(styles.itemSeparatorSeparator(), className)}
      {...props}
    />
  );
};

const Item: FC<ItemProps> = (inputProps) => {
  const {
    className,
    variant = "default",
    size = "default",
    render,
    ...props
  } = inputProps;
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(itemVariants({ variant, size, className })),
      },
      props,
    ),
    render,
    state: {
      slot: "item",
      variant,
      size,
    },
  });
};

const ItemMedia: FC<ItemMediaProps> = (inputProps) => {
  const { className, variant = "default", ...props } = inputProps;
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  );
};

const ItemContent: FC<ItemContentProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="item-content"
      className={cn(styles.itemContentDiv(), className)}
      {...props}
    />
  );
};

const ItemTitle: FC<ItemTitleProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="item-title"
      className={cn(styles.itemTitleDiv(), className)}
      {...props}
    />
  );
};

const ItemDescription: FC<ItemDescriptionProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <p
      data-slot="item-description"
      className={cn(styles.itemDescriptionP(), className)}
      {...props}
    />
  );
};

const ItemActions: FC<ItemActionsProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="item-actions"
      className={cn(styles.itemActionsDiv(), className)}
      {...props}
    />
  );
};

const ItemHeader: FC<ItemHeaderProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="item-header"
      className={cn(styles.itemHeaderDiv(), className)}
      {...props}
    />
  );
};

const ItemFooter: FC<ItemFooterProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="item-footer"
      className={cn(styles.itemFooterDiv(), className)}
      {...props}
    />
  );
};

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
};
