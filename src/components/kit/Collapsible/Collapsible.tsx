"use client";
import { collapsibleTriggerStyles } from "./Collapsible.styles";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import type {
  CollapsibleProps,
  CollapsibleTriggerProps,
  CollapsibleContentProps,
} from "./Collapsible.types";

function Collapsible(props: CollapsibleProps) {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger(inputProps: CollapsibleTriggerProps) {
  const { className, ...props } = inputProps;
  const triggerClassName: React.ComponentProps<
    typeof CollapsiblePrimitive.Trigger
  >["className"] =
    typeof className === "function"
      ? function (state) {
          return collapsibleTriggerStyles({ className: className(state) });
        }
      : collapsibleTriggerStyles({ className });
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      {...props}
      className={triggerClassName}
    />
  );
}

function CollapsibleContent(props: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Panel data-slot="collapsible-content" {...props} />
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
