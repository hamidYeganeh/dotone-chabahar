"use client";
import { tabsSlots } from "./Tabs.styles";
import type { FC } from "react";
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

const Tabs: FC<TabsProps> = (inputProps) => {
  const { className, orientation = "horizontal", ...props } = inputProps;
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(styles.tabsRoot(), className)}
      {...props}
    />
  );
};

const TabsList: FC<TabsListProps> = (inputProps) => {
  const { className, variant = "default", ...props } = inputProps;
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
};

const TabsTrigger: FC<TabsTriggerProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(styles.tabsTriggerTab(), className)}
      {...props}
    />
  );
};

const TabsContent: FC<TabsContentProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn(styles.tabsContentPanel(), className)}
      {...props}
    />
  );
};

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
