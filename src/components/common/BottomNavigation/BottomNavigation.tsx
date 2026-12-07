"use client";
import type { FC, PropsWithChildren } from "react";
import { useTranslations } from "next-intl";
import { BottomNavigationItem } from "./BottomNavigationItem";
import { BottomNavigationRoot } from "./BottomNavigationRoot";
import { useScrollCompact } from "./useScrollCompact";
import { usePathname } from "next/navigation";
import { destinations } from "./BottomNavigation.items";

export const BottomNavigation: FC<PropsWithChildren> = () => {
  const t = useTranslations("navigation");
  const path = usePathname();
  const activeIndex = destinations.findIndex((item) => item.href === path);
  const compact = useScrollCompact();

  const navigationItems = destinations.map(({ href, label, Icon }, index) => (
    <BottomNavigationItem
      key={href}
      href={href}
      label={t(label)}
      Icon={Icon}
      active={href === path}
      backward={index > activeIndex}
      compact={compact}
    />
  ));

  return (
    <BottomNavigationRoot label={t("label")} compact={compact}>
      {navigationItems}
    </BottomNavigationRoot>
  );
};
