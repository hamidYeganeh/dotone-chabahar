"use client";
import { memo, useEffect } from "react";
import { spring, useTempoTransition } from "@animate-ui/react/utils/motion";
import {
  motion,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
function Numeral({
  digit,
  position,
}: {
  digit: number;
  position: MotionValue<number>;
}) {
  const y = useTransform(position, (n) => {
    const offset = (10 + digit - (n % 10)) % 10;
    return (offset > 5 ? offset - 10 : offset) * 100 + "%";
  });
  return (
    <motion.span className="absolute inset-0 text-center" style={{ y }}>
      {digit.toLocaleString("fa-IR")}
    </motion.span>
  );
}
const Digit = memo(function Digit({ value }: { value: number }) {
  const timing = useTempoTransition(spring.selection);
  const position = useSpring(value, timing);
  useEffect(() => {
    position.set(value);
  }, [position, value]);
  return (
    <span className="relative inline-grid overflow-hidden leading-[1.55] tabular-nums">
      {Array.from("۰۱۲۳۴۵۶۷۸۹", (digit) => (
        <span key={digit} className="invisible col-start-1 row-start-1">
          {digit}
        </span>
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <Numeral key={i} digit={i} position={position} />
      ))}
    </span>
  );
});
export const SlidingNumber = memo(function SlidingNumber({
  value,
  minimumDigits = 1,
}: {
  value: number;
  minimumDigits?: number;
}) {
  const reduced = useReducedMotion();
  const digits = Math.max(minimumDigits, String(value).length);
  const localized = value.toLocaleString("fa-IR", {
    minimumIntegerDigits: minimumDigits,
  });
  return (
    <span dir="ltr" className="inline-flex align-middle">
      <span className="sr-only">{localized}</span>
      <span className="inline-flex" aria-hidden>
        {reduced
          ? localized
          : Array.from({ length: digits }, (_, i) => {
              const place = 10 ** (digits - i - 1);
              return <Digit key={place} value={Math.floor(value / place)} />;
            })}
      </span>
    </span>
  );
});
