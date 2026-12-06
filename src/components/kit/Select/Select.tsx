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

const SelectGroup: FC<SelectGroupProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn(styles.selectGroupGroup(), className)}
      {...props}
    />
  );
};

const SelectValue: FC<SelectValueProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn(styles.selectValueValue(), className)}
      {...props}
    />
  );
};

const SelectTrigger: FC<SelectTriggerProps> = (inputProps) => {
  const {
    className,
    size = "md",
    color = "default",
    children,
    ...props
  } = inputProps;
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-color={color}
      className={cn(styles.selectTriggerTrigger(), className)}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className={styles.selectTriggerChevronDownIcon()} />
        }
      />
    </SelectPrimitive.Trigger>
  );
};

const SelectContent: FC<SelectContentProps> = (inputProps) => {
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
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className={styles.selectContentPositioner()}
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(styles.selectContentPopup(), className)}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
};

const SelectLabel: FC<SelectLabelProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(styles.selectLabelGroupLabel(), className)}
      {...props}
    />
  );
};

const SelectItem: FC<SelectItemProps> = (inputProps) => {
  const { className, children, ...props } = inputProps;
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(styles.selectItemItem(), className)}
      {...props}
    >
      <SelectPrimitive.ItemText className={styles.selectItemItemText()}>
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={<span className={styles.selectItemSpan()} />}
      >
        <CheckIcon className={styles.selectItemCheckIcon()} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
};

const SelectSeparator: FC<SelectSeparatorProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(styles.selectSeparatorSeparator(), className)}
      {...props}
    />
  );
};

const SelectScrollUpButton: FC<SelectScrollUpButtonProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(styles.selectScrollUpButtonScrollUpArrow(), className)}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  );
};

const SelectScrollDownButton: FC<SelectScrollDownButtonProps> = (
  inputProps,
) => {
  const { className, ...props } = inputProps;
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(styles.selectScrollDownButtonScrollDownArrow(), className)}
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
