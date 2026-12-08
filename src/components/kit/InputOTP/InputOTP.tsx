"use client";
import { inputOTPSlots } from "./InputOTP.styles";
import * as React from "react";
import { cn } from "cn";
import {
  OTPInput,
  OTPInputContext,
} from "@animate-ui/react/primitives/input-otp";
import { MinusIcon } from "lucide-react";
import type {
  InputOTPProps,
  InputOTPGroupProps,
  InputOTPSlotProps,
  InputOTPSeparatorProps,
} from "./InputOTP.types";

const styles = inputOTPSlots();

function InputOTP(inputProps: InputOTPProps) {
  const {
    className,
    containerClassName,
    color = "default",
    ...props
  } = inputProps;
  const containerClasses = styles.container({ className: containerClassName });
  const inputClasses = cn(styles.inputOTPOTPInput(), className);
  return (
    <OTPInput
      data-slot="input-otp"
      data-color={color}
      containerClassName={containerClasses}
      spellCheck={false}
      className={inputClasses}
      {...props}
      autoComplete="off"
    />
  );
}

function InputOTPGroup(inputProps: InputOTPGroupProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.inputOTPGroupDiv(), className);
  return (
    <div data-slot="input-otp-group" className={divClassName} {...props} />
  );
}

function InputOTPSlot(inputProps: InputOTPSlotProps) {
  const { index, className, ...props } = inputProps;
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  const divClassName = cn(styles.inputOTPSlotDiv(), className);
  const divClassName2 = styles.inputOTPSlotDiv2();
  const divClassName3 = styles.inputOTPSlotDiv3();
  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={divClassName}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className={divClassName2}>
          <div className={divClassName3} />
        </div>
      )}
    </div>
  );
}

function InputOTPSeparator(props: InputOTPSeparatorProps) {
  const divClassName = styles.inputOTPSeparatorDiv();
  return (
    <div
      data-slot="input-otp-separator"
      className={divClassName}
      role="separator"
      {...props}
    >
      <MinusIcon />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
