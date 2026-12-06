import type { PropsWithChildren } from "react";
import type { LucideIcon } from "lucide-react";
export type NavigationDestination = {
  href: string;
  label: string;
  Icon: LucideIcon;
};
export type BottomNavigationItemProps = NavigationDestination & {
  active: boolean;
  backward: boolean;
  compact: boolean;
};

export type BottomNavigationRootProps = PropsWithChildren<{
  label: string;
  compact?: boolean;
  className?: string;
}>;
