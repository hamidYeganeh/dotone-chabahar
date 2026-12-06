"use client";
import { inputOTPSlots } from "./InputOTP.styles";
import type { FC } from "react";
import * as React from "react";
import { cn } from "cn";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import type {
  InputOTPProps,
  InputOTPGroupProps,
  InputOTPSlotProps,
  InputOTPSeparatorProps,
} from "./InputOTP.types";

const styles = inputOTPSlots();

const InputOTP: FC<InputOTPProps> = (inputProps) => {
  const {
    className,
    containerClassName,
    color = "default",
    ...props
  } = inputProps;
  return (
    <OTPInput
      data-slot="input-otp"
      data-color={color}
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName,
      )}
      spellCheck={false}
      className={cn(styles.inputOTPOTPInput(), className)}
      {...props}
    />
  );
};

const InputOTPGroup: FC<InputOTPGroupProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="input-otp-group"
      className={cn(styles.inputOTPGroupDiv(), className)}
      {...props}
    />
  );
};

const InputOTPSlot: FC<InputOTPSlotProps> = (inputProps) => {
  const { index, className, ...props } = inputProps;
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(styles.inputOTPSlotDiv(), className)}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className={styles.inputOTPSlotDiv2()}>
          <div className={styles.inputOTPSlotDiv3()} />
        </div>
      )}
    </div>
  );
};

const InputOTPSeparator: FC<InputOTPSeparatorProps> = (inputProps) => {
  const { ...props } = inputProps;
  return (
    <div
      data-slot="input-otp-separator"
      className={styles.inputOTPSeparatorDiv()}
      role="separator"
      {...props}
    >
      <MinusIcon />
    </div>
  );
};

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
