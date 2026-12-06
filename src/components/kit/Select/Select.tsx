"use client";
import { selectSlots } from "./Select.styles";
import type { FC } from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "cn";
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react";
import type {
  SelectGroupProps,
  SelectValueProps,
  SelectTriggerProps,
  SelectContentProps,
  SelectLabelProps,
  SelectItemProps,
  SelectSeparatorProps,
  SelectScrollUpButtonProps,
  SelectScrollDownButtonProps,
} from "./Select.types";

const styles = selectSlots();

const Select = SelectPrimitive.Root;

function SelectGroup(inputProps: SelectGroupProps) {
  const { className, ...props } = inputProps;
  const groupClassName = cn(styles.selectGroupGroup(), className);
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={groupClassName}
      {...props}
    />
  );
}

function SelectValue(inputProps: SelectValueProps) {
  const { className, ...props } = inputProps;
  const valueClassName = cn(styles.selectValueValue(), className);
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={valueClassName}
      {...props}
    />
  );
}

function SelectTrigger(inputProps: SelectTriggerProps) {
  const {
    className,
    size = "md",
    color = "default",
    children,
    ...props
  } = inputProps;
  const triggerClassName = cn(styles.selectTriggerTrigger(), className);
  const chevronDownIconClassName = styles.selectTriggerChevronDownIcon();
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-color={color}
      className={triggerClassName}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={<ChevronDownIcon className={chevronDownIconClassName} />}
      />
    </SelectPrimitive.Trigger>
  );
}

function SelectContent(inputProps: SelectContentProps) {
  const {
    className,
    children,
    side = "bottom",
    sideOffset = 4,
    align = "center",
    alignOffset = 0,
    alignItemWithTrigger = true,
    ...props
  } = inputProps;
  const positionerClassName = styles.selectContentPositioner();
  const popupClassName = cn(styles.selectContentPopup(), className);
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className={positionerClassName}
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={popupClassName}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel(inputProps: SelectLabelProps) {
  const { className, ...props } = inputProps;
  const groupLabelClassName = cn(styles.selectLabelGroupLabel(), className);
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={groupLabelClassName}
      {...props}
    />
  );
}

function SelectItem(inputProps: SelectItemProps) {
  const { className, children, ...props } = inputProps;
  const itemClassName = cn(styles.selectItemItem(), className);
  const itemTextClassName = styles.selectItemItemText();
  const spanClassName = styles.selectItemSpan();
  const checkIconClassName = styles.selectItemCheckIcon();
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={itemClassName}
      {...props}
    >
      <SelectPrimitive.ItemText className={itemTextClassName}>
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className={spanClassName} />}
      >
        <CheckIcon className={checkIconClassName} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator(inputProps: SelectSeparatorProps) {
  const { className, ...props } = inputProps;
  const separatorClassName = cn(styles.selectSeparatorSeparator(), className);
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={separatorClassName}
      {...props}
    />
  );
}

function SelectScrollUpButton(inputProps: SelectScrollUpButtonProps) {
  const { className, ...props } = inputProps;
  const scrollUpArrowClassName = cn(
    styles.selectScrollUpButtonScrollUpArrow(),
    className,
  );
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={scrollUpArrowClassName}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  );
}

const SelectScrollDownButton: FC<SelectScrollDownButtonProps> =
  function SelectScrollDownButton(inputProps) {
    const { className, ...props } = inputProps;
    const scrollDownArrowClassName = cn(
      styles.selectScrollDownButtonScrollDownArrow(),
      className,
    );
    return (
      <SelectPrimitive.ScrollDownArrow
        data-slot="select-scroll-down-button"
        className={scrollDownArrowClassName}
        {...props}
      >
        <ChevronDownIcon />
      </SelectPrimitive.ScrollDownArrow>
    );
  };

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
