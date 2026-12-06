import { itemSlots } from "./Item.styles";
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

function ItemGroup(inputProps: ItemGroupProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.itemGroupDiv(), className);
  return (
    <div
      role="list"
      data-slot="item-group"
      className={divClassName}
      {...props}
    />
  );
}

function ItemSeparator(inputProps: ItemSeparatorProps) {
  const { className, ...props } = inputProps;
  const separatorClassName = cn(styles.itemSeparatorSeparator(), className);
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={separatorClassName}
      {...props}
    />
  );
}

function Item(inputProps: ItemProps) {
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
}

function ItemMedia(inputProps: ItemMediaProps) {
  const { className, variant = "default", ...props } = inputProps;
  const divClassName = cn(itemMediaVariants({ variant, className }));
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={divClassName}
      {...props}
    />
  );
}

function ItemContent(inputProps: ItemContentProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.itemContentDiv(), className);
  return <div data-slot="item-content" className={divClassName} {...props} />;
}

function ItemTitle(inputProps: ItemTitleProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.itemTitleDiv(), className);
  return <div data-slot="item-title" className={divClassName} {...props} />;
}

function ItemDescription(inputProps: ItemDescriptionProps) {
  const { className, ...props } = inputProps;
  const pClassName = cn(styles.itemDescriptionP(), className);
  return <p data-slot="item-description" className={pClassName} {...props} />;
}

function ItemActions(inputProps: ItemActionsProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.itemActionsDiv(), className);
  return <div data-slot="item-actions" className={divClassName} {...props} />;
}

function ItemHeader(inputProps: ItemHeaderProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.itemHeaderDiv(), className);
  return <div data-slot="item-header" className={divClassName} {...props} />;
}

function ItemFooter(inputProps: ItemFooterProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.itemFooterDiv(), className);
  return <div data-slot="item-footer" className={divClassName} {...props} />;
}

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
