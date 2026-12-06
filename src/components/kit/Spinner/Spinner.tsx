import { spinnerSlots } from "./Spinner.styles";
import type { FC } from "react";
import { cn } from "cn";
import { Loader2Icon } from "lucide-react";
import type { SpinnerProps } from "./Spinner.types";

const styles = spinnerSlots();

const Spinner: FC<SpinnerProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn(styles.spinnerLoader2Icon(), className)}
      {...props}
    />
  );
};

export { Spinner };
