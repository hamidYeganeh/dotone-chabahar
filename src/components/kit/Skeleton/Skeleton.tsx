import { skeletonSlots } from "./Skeleton.styles";
import { cn } from "cn";
import type { SkeletonProps } from "./Skeleton.types";

const styles = skeletonSlots();

function Skeleton(inputProps: SkeletonProps) {
  const { className, ...props } = inputProps;
  const divClassName = cn(styles.skeletonDiv(), className);
  return <div data-slot="skeleton" className={divClassName} {...props} />;
}

export { Skeleton };
