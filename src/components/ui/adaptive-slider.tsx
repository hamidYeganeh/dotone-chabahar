"use client";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

type Props = {
  label: string;
  valueText?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  value?: number;
  onChange?: (value: number) => void;
};

export function AdaptiveSlider({
  label,
  valueText,
  min = 50,
  max = 350,
  step = 25,
  defaultValue = 200,
  value,
  onChange,
}: Props) {
  const [internal, setInternal] = useState(defaultValue);
  const current = Math.max(min, Math.min(max, value ?? internal));
  const fraction = max > min ? (current - min) / (max - min) : 0;
  const offset = `calc(${fraction * 100}% - ${fraction * 44}px)`;
  const transition = useReducedMotion()
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 300, damping: 30 };
  return (
    <div
      dir="ltr"
      className="relative h-11 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
    >
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-primary to-secondary"
        animate={{
          width: `calc(${fraction * 100}% + ${(1 - fraction) * 44}px)`,
        }}
        transition={transition}
      />
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-between px-5"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="size-1 rounded-full bg-foreground/20" />
        ))}
      </div>
      <motion.span
        aria-hidden
        className="absolute top-1.5 ml-1.5 size-8 rounded-full bg-background shadow-sm"
        animate={{ left: offset }}
        transition={transition}
      />
      <input
        className="absolute inset-0 size-full cursor-pointer touch-none opacity-0"
        type="range"
        autoComplete="off"
        aria-label={label}
        aria-valuetext={valueText}
        min={min}
        max={max}
        step={step}
        disabled={min === max}
        value={current}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (value === undefined) setInternal(next);
          onChange?.(next);
        }}
      />
    </div>
  );
}
