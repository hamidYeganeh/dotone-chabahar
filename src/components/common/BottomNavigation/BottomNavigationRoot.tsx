"use client";

import type { FC } from "react";
import { motion } from "motion/react";
import {
  spring,
  useShouldReduceMotion,
  useTempoTransition,
} from "@animate-ui/react/utils/motion";
import { bottomNavigationStyles } from "./BottomNavigation.styles";
import type { BottomNavigationRootProps } from "./BottomNavigation.types";

export const BottomNavigationRoot: FC<BottomNavigationRootProps> = (props) => {
  const { children, label, compact = false, className } = props;
  const reduce = useShouldReduceMotion();
  const selection = useTempoTransition(spring.selection);
  return (
    <motion.nav
      aria-label={label}
      data-slot="bottom-navigation"
      className={bottomNavigationStyles().root({ className })}
      initial={false}
      animate={{ y: compact ? 22 : 0 }}
      transition={reduce ? { duration: 0 } : selection}
    >
      {children}
    </motion.nav>
  );
};
