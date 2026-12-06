"use client";
import { collapsibleTriggerStyles } from "./Collapsible.styles";
import type { FC } from "react";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import type {
  CollapsibleProps,
  CollapsibleTriggerProps,
  CollapsibleContentProps,
} from "./Collapsible.types";

const Collapsible: FC<CollapsibleProps> = (inputProps) => {
  const { ...props } = inputProps;
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
};

const CollapsibleTrigger: FC<CollapsibleTriggerProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      {...props}
      className={
        typeof className === "function"
          ? (state) => collapsibleTriggerStyles({ className: className(state) })
          : collapsibleTriggerStyles({ className })
      }
    />
  );
};

const CollapsibleContent: FC<CollapsibleContentProps> = (inputProps) => {
  const { ...props } = inputProps;
  return (
    <CollapsiblePrimitive.Panel data-slot="collapsible-content" {...props} />
  );
};

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
