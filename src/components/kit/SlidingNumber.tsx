"use client";
import { useEffect } from "react";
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
function Digit({ value }: { value: number }) {
  const position = useSpring(value, { stiffness: 280, damping: 18, mass: 0.3 });
  useEffect(() => {
    position.set(value);
  }, [position, value]);
  return (
    <span className="relative inline-block w-[1ch] overflow-hidden tabular-nums">
      <span className="invisible">۰</span>
      {Array.from({ length: 10 }, (_, i) => (
        <Numeral key={i} digit={i} position={position} />
      ))}
    </span>
  );
}
export function SlidingNumber({ value }: { value: number }) {
  const reduced = useReducedMotion();
  return (
    <span dir="ltr" className="inline-flex align-middle">
      <span className="sr-only">{value.toLocaleString("fa-IR")}</span>
      <span className="inline-flex" aria-hidden>
        {reduced
          ? value.toLocaleString("fa-IR")
          : Array.from(String(value), (_, i) => {
              const place = 10 ** (String(value).length - i - 1);
              return <Digit key={place} value={Math.floor(value / place)} />;
            })}
      </span>
    </span>
  );
}
