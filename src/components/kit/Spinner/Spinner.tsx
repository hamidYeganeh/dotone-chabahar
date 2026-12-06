import { spinnerSlots } from "./Spinner.styles";
import { cn } from "cn";
import { Loader2Icon } from "lucide-react";
import type { SpinnerProps } from "./Spinner.types";

const styles = spinnerSlots();

function Spinner(inputProps: SpinnerProps) {
  const { className, ...props } = inputProps;
  const loader2IconClassName = cn(styles.spinnerLoader2Icon(), className);
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={loader2IconClassName}
      {...props}
    />
  );
}

export { Spinner };
