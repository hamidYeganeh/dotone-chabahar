"use client";
import { tabsSlots } from "./Tabs.styles";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";
import type {
  TabsProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
} from "./Tabs.types";
import { tabsListVariants } from "./Tabs.styles";
const styles = tabsSlots();

function Tabs(inputProps: TabsProps) {
  const { className, orientation = "horizontal", ...props } = inputProps;
  const rootClassName = cn(styles.tabsRoot(), className);
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={rootClassName}
      {...props}
    />
  );
}

function TabsList(inputProps: TabsListProps) {
  const { className, variant = "default", ...props } = inputProps;
  const listClassName = cn(tabsListVariants({ variant }), className);
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={listClassName}
      {...props}
    />
  );
}

function TabsTrigger(inputProps: TabsTriggerProps) {
  const { className, ...props } = inputProps;
  const tabClassName = cn(styles.tabsTriggerTab(), className);
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={tabClassName}
      {...props}
    />
  );
}

function TabsContent(inputProps: TabsContentProps) {
  const { className, ...props } = inputProps;
  const panelClassName = cn(styles.tabsContentPanel(), className);
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={panelClassName}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
