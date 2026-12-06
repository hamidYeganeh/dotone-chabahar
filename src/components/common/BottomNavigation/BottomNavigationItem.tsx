"use client";
import type { FC } from "react";

import Link from "next/link";
import { motion } from "motion/react";
import {
  spring,
  useShouldReduceMotion,
  useTempoTransition,
} from "@animate-ui/react/utils/motion";
import { bottomNavigationStyles } from "./BottomNavigation.styles";
import type { BottomNavigationItemProps } from "./BottomNavigation.types";

export const BottomNavigationItem: FC<BottomNavigationItemProps> = (props) => {
  const { href, label, Icon, active, backward, compact } = props;
  const reduce = useShouldReduceMotion();
  const selection = useTempoTransition(spring.selection);
  const { item, indicator } = bottomNavigationStyles();

  return (
    <Link
      data-slot="bottom-navigation-item"
      className={item()}
      transitionTypes={backward ? ["nav-back"] : ["nav-forward"]}
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
    >
      {active && (
        <motion.span
          data-slot="bottom-navigation-indicator"
          aria-hidden
          className={indicator()}
          layoutId={reduce ? undefined : "active-destination"}
          transition={selection}
        />
      )}
      <Icon aria-hidden size={23} strokeWidth={1.6} />
      <motion.span
        data-slot="bottom-navigation-label"
        animate={{ opacity: compact ? 0 : 1 }}
      >
        {label}
      </motion.span>
    </Link>
  );
};
