import type { FieldColor } from "@kit/Input";
import type * as React from "react";
import type { OTPInput } from "@animate-ui/react/primitives/input-otp";

export type InputOTPProps = React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
  color?: FieldColor;
};

export type InputOTPGroupProps = React.ComponentProps<"div">;

export type InputOTPSlotProps = React.ComponentProps<"div"> & {
  index: number;
};

export type InputOTPSeparatorProps = React.ComponentProps<"div">;
