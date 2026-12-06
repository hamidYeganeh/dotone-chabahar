"use client";
import { comboboxSlots } from "./Combobox.styles";
import type { FC } from "react";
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

const ComboboxValue: FC<ComboboxValueProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
};

const ComboboxTrigger: FC<ComboboxTriggerProps> = (inputProps) => {
  const { className, children, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn(styles.comboboxTriggerTrigger(), className)}
      {...props}
    >
      {children}
      <ChevronDownIcon className={styles.comboboxTriggerChevronDownIcon()} />
    </ComboboxPrimitive.Trigger>
  );
};

const ComboboxClear: FC<ComboboxClearProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      render={<InputGroupButton variant="ghost" size="xs" isIconOnly />}
      className={cn(className)}
      {...props}
    >
      <XIcon className={styles.comboboxClearXIcon()} />
    </ComboboxPrimitive.Clear>
  );
};

const ComboboxInput: FC<ComboboxInputProps> = (inputProps) => {
  const {
    className,
    children,
    disabled = false,
    showTrigger = true,
    showClear = false,
    ...props
  } = inputProps;
  return (
    <InputGroup className={cn(styles.comboboxInputInputGroup(), className)}>
      <ComboboxPrimitive.Input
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
            className={styles.comboboxInputInputGroupButton()}
            disabled={disabled}
          />
        )}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
};

const ComboboxContent: FC<ComboboxContentProps> = (inputProps) => {
  const {
    className,
    side = "bottom",
    sideOffset = 6,
    align = "start",
    alignOffset = 0,
    anchor,
    ...props
  } = inputProps;
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className={styles.comboboxContentPositioner()}
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-chips={!!anchor}
          className={cn(styles.comboboxContentPopup(), className)}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
};

const ComboboxList: FC<ComboboxListProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(styles.comboboxListList(), className)}
      {...props}
    />
  );
};

const ComboboxItem: FC<ComboboxItemProps> = (inputProps) => {
  const { className, children, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(styles.comboboxItemItem(), className)}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={<span className={styles.comboboxItemSpan()} />}
      >
        <CheckIcon className={styles.comboboxItemCheckIcon()} />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
};

const ComboboxGroup: FC<ComboboxGroupProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  );
};

const ComboboxLabel: FC<ComboboxLabelProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(styles.comboboxLabelGroupLabel(), className)}
      {...props}
    />
  );
};

const ComboboxCollection: FC<ComboboxCollectionProps> = (inputProps) => {
  const { ...props } = inputProps;
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  );
};

const ComboboxEmpty: FC<ComboboxEmptyProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(styles.comboboxEmptyEmpty(), className)}
      {...props}
    />
  );
};

const ComboboxSeparator: FC<ComboboxSeparatorProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn(styles.comboboxSeparatorSeparator(), className)}
      {...props}
    />
  );
};

const ComboboxChips: FC<ComboboxChipsProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(styles.comboboxChipsChips(), className)}
      {...props}
    />
  );
};

const ComboboxChip: FC<ComboboxChipProps> = (inputProps) => {
  const { className, children, showRemove = true, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(styles.comboboxChipChip(), className)}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          render={<Button variant="ghost" size="xs" isIconOnly />}
          className={styles.comboboxChipChipRemove()}
          data-slot="combobox-chip-remove"
        >
          <XIcon className={styles.comboboxChipXIcon()} />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  );
};

const ComboboxChipsInput: FC<ComboboxChipsInputProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn(styles.comboboxChipsInputInput(), className)}
      {...props}
    />
  );
};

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
