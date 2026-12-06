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

function Accordion({ className, ...props }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={
        typeof className === "function"
          ? (state) => root({ className: className(state) })
          : root({ className })
      }
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={
        typeof className === "function"
          ? (state) => item({ className: className(state) })
          : item({ className })
      }
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header className={header()}>
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={
          typeof className === "function"
            ? (state) => trigger({ className: className(state) })
            : trigger({ className })
        }
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className={collapsedIcon()}
        />
        <ChevronUpIcon
          data-slot="accordion-trigger-icon"
          className={expandedIcon()}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={
        typeof className === "function"
          ? (state) => panel({ className: className(state) })
          : panel()
      }
      {...props}
    >
      <div
        className={content({
          className: typeof className === "string" ? className : undefined,
        })}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
