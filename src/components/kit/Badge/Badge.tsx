import type { FC } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import type { BadgeProps } from "./Badge.types";
import { badgeVariants } from "./Badge.styles";
const Badge: FC<BadgeProps> = (inputProps) => {
  const { className, variant = "default", render, ...props } = inputProps;
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
};

export { Badge, badgeVariants };
