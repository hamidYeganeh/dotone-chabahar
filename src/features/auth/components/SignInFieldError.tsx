"use client";

import { transition, useTempoTransition } from "@animate-ui/react/utils/motion";
import { FieldError } from "@kit/Field";
import { AnimatePresence, motion } from "motion/react";

type SignInFieldErrorProps = {
  id: string;
  error?: string;
};

export function SignInFieldError({ id, error }: SignInFieldErrorProps) {
  const timing = useTempoTransition(transition.menu);

  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.div
          key="error"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={timing}
          exit={{ opacity: 0, transition: timing }}
        >
          <FieldError id={id}>{error}</FieldError>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
