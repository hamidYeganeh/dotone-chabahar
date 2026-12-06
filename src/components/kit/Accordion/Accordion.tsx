"use client";
import { Accordion as AccordionPrimitive } from "@animate-ui/react/primitives/base-ui/accordion";
import { accordionStyles } from "./Accordion.styles";
import type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from "./Accordion.types";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

const {
  root,
  item,
  header,
  trigger,
  collapsedIcon,
  expandedIcon,
  panel,
  content,
} = accordionStyles();

function Accordion(inputProps: AccordionProps) {
  const { className, ...props } = inputProps;
  const rootClassName: React.ComponentProps<
    typeof AccordionPrimitive.Root
  >["className"] =
    typeof className === "function"
      ? function (state) {
          return root({ className: className(state) });
        }
      : root({ className });
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={rootClassName}
      {...props}
    />
  );
}

function AccordionItem(inputProps: AccordionItemProps) {
  const { className, ...props } = inputProps;
  const itemClassName: React.ComponentProps<
    typeof AccordionPrimitive.Item
  >["className"] =
    typeof className === "function"
      ? function (state) {
          return item({ className: className(state) });
        }
      : item({ className });
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={itemClassName}
      {...props}
    />
  );
}

function AccordionTrigger(inputProps: AccordionTriggerProps) {
  const { className, children, ...props } = inputProps;
  const headerClassName = header();
  const triggerClassName: React.ComponentProps<
    typeof AccordionPrimitive.Trigger
  >["className"] =
    typeof className === "function"
      ? function (state) {
          return trigger({ className: className(state) });
        }
      : trigger({ className });
  const chevronDownIconClassName = collapsedIcon();
  const chevronUpIconClassName = expandedIcon();
  return (
    <AccordionPrimitive.Header className={headerClassName}>
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={triggerClassName}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className={chevronDownIconClassName}
        />
        <ChevronUpIcon
          data-slot="accordion-trigger-icon"
          className={chevronUpIconClassName}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent(inputProps: AccordionContentProps) {
  const { className, children, ...props } = inputProps;
  const panelClassName: React.ComponentProps<
    typeof AccordionPrimitive.Panel
  >["className"] =
    typeof className === "function"
      ? function (state) {
          return panel({ className: className(state) });
        }
      : panel();
  const divClassName = content({
    className: typeof className === "string" ? className : undefined,
  });
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={panelClassName}
      {...props}
    >
      <div className={divClassName}>{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
