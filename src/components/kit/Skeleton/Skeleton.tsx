import { skeletonSlots } from "./Skeleton.styles";
import type { FC } from "react";
import { cn } from "cn";
import type { SkeletonProps } from "./Skeleton.types";

const styles = skeletonSlots();

const Skeleton: FC<SkeletonProps> = (inputProps) => {
  const { className, ...props } = inputProps;
  return (
    <div
      data-slot="skeleton"
      className={cn(styles.skeletonDiv(), className)}
      {...props}
    />
  );
};

export { Skeleton };
