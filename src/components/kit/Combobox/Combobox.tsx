"use client";
import { comboboxSlots } from "./Combobox.styles";
import * as React from "react";
import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { cn } from "cn";
import { Button } from "@kit/Button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@kit/InputGroup";
import { ChevronDownIcon, XIcon, CheckIcon } from "lucide-react";
import type {
  ComboboxValueProps,
  ComboboxTriggerProps,
  ComboboxClearProps,
  ComboboxInputProps,
  ComboboxContentProps,
  ComboboxListProps,
  ComboboxItemProps,
  ComboboxGroupProps,
  ComboboxLabelProps,
  ComboboxCollectionProps,
  ComboboxEmptyProps,
  ComboboxSeparatorProps,
  ComboboxChipsProps,
  ComboboxChipProps,
  ComboboxChipsInputProps,
} from "./Combobox.types";

const styles = comboboxSlots();

const Combobox = ComboboxPrimitive.Root;

function ComboboxValue(props: ComboboxValueProps) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

function ComboboxTrigger(inputProps: ComboboxTriggerProps) {
  const { className, children, ...props } = inputProps;
  const triggerClassName = cn(styles.comboboxTriggerTrigger(), className);
  const chevronDownIconClassName = styles.comboboxTriggerChevronDownIcon();
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={triggerClassName}
      {...props}
    >
      {children}
      <ChevronDownIcon className={chevronDownIconClassName} />
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxClear(inputProps: ComboboxClearProps) {
  const { className, ...props } = inputProps;
  const xIconClassName = styles.comboboxClearXIcon();
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={<InputGroupButton variant="ghost" size="xs" isIconOnly />}
      className={className}
      {...props}
    >
      <XIcon className={xIconClassName} />
    </ComboboxPrimitive.Clear>
  );
}

function ComboboxInput(inputProps: ComboboxInputProps) {
  const {
    className,
    children,
    disabled = false,
    showTrigger = true,
    showClear = false,
    ...props
  } = inputProps;
  const inputGroupClassName = cn(styles.comboboxInputInputGroup(), className);
  const inputGroupButtonClassName = styles.comboboxInputInputGroupButton();
  return (
    <InputGroup className={inputGroupClassName}>
      <ComboboxPrimitive.Input
        autoComplete="off"
        render={<InputGroupInput disabled={disabled} />}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {showTrigger && (
          <InputGroupButton
            size="xs"
            isIconOnly
            variant="ghost"
            render={<ComboboxTrigger />}
            data-slot="input-group-button"
            className={inputGroupButtonClassName}
            disabled={disabled}
          />
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
}

function ComboboxContent(inputProps: ComboboxContentProps) {
  const {
    className,
    side = "bottom",
    sideOffset = 6,
    align = "start",
    alignOffset = 0,
    anchor,
    ...props
  } = inputProps;
  const positionerClassName = styles.comboboxContentPositioner();
  const popupClassName = cn(styles.comboboxContentPopup(), className);
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={positionerClassName}
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-chips={!!anchor}
          className={popupClassName}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxList(inputProps: ComboboxListProps) {
  const { className, ...props } = inputProps;
  const listClassName = cn(styles.comboboxListList(), className);
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={listClassName}
      {...props}
    />
  );
}

function ComboboxItem(inputProps: ComboboxItemProps) {
  const { className, children, ...props } = inputProps;
  const itemClassName = cn(styles.comboboxItemItem(), className);
  const spanClassName = styles.comboboxItemSpan();
  const checkIconClassName = styles.comboboxItemCheckIcon();
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={itemClassName}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={<span className={spanClassName} />}
      >
        <CheckIcon className={checkIconClassName} />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxGroup(inputProps: ComboboxGroupProps) {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={className}
      {...props}
    />
  );
}

function ComboboxLabel(inputProps: ComboboxLabelProps) {
  const { className, ...props } = inputProps;
  const groupLabelClassName = cn(styles.comboboxLabelGroupLabel(), className);
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={groupLabelClassName}
      {...props}
    />
  );
}

function ComboboxCollection(props: ComboboxCollectionProps) {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  );
}

function ComboboxEmpty(inputProps: ComboboxEmptyProps) {
  const { className, ...props } = inputProps;
  const emptyClassName = cn(styles.comboboxEmptyEmpty(), className);
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={emptyClassName}
      {...props}
    />
  );
}

function ComboboxSeparator(inputProps: ComboboxSeparatorProps) {
  const { className, ...props } = inputProps;
  const separatorClassName = cn(styles.comboboxSeparatorSeparator(), className);
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={separatorClassName}
      {...props}
    />
  );
}

function ComboboxChips(inputProps: ComboboxChipsProps) {
  const { className, ...props } = inputProps;
  const chipsClassName = cn(styles.comboboxChipsChips(), className);
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={chipsClassName}
      {...props}
    />
  );
}

function ComboboxChip(inputProps: ComboboxChipProps) {
  const { className, children, showRemove = true, ...props } = inputProps;
  const chipClassName = cn(styles.comboboxChipChip(), className);
  const chipRemoveClassName = styles.comboboxChipChipRemove();
  const xIconClassName = styles.comboboxChipXIcon();
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={chipClassName}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          render={<Button variant="ghost" size="xs" isIconOnly />}
          className={chipRemoveClassName}
          data-slot="combobox-chip-remove"
        >
          <XIcon className={xIconClassName} />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput(inputProps: ComboboxChipsInputProps) {
  const { className, ...props } = inputProps;
  const inputClassName = cn(styles.comboboxChipsInputInput(), className);
  return (
    <ComboboxPrimitive.Input
      autoComplete="off"
      data-slot="combobox-chip-input"
      className={inputClassName}
      {...props}
    />
  );
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
