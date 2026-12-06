import type * as React from "react";
import type { useRender } from "@base-ui/react/use-render";
import type { VariantProps } from "tailwind-variants";
import type { Separator } from "@kit/Separator";
import type { itemVariants, itemMediaVariants } from "./Item.styles";
export type ItemGroupProps = React.ComponentProps<"div">;

export type ItemSeparatorProps = React.ComponentProps<typeof Separator>;

export type ItemProps = useRender.ComponentProps<"div"> &
  VariantProps<typeof itemVariants>;

export type ItemMediaProps = React.ComponentProps<"div"> &
  VariantProps<typeof itemMediaVariants>;

export type ItemContentProps = React.ComponentProps<"div">;

export type ItemTitleProps = React.ComponentProps<"div">;

export type ItemDescriptionProps = React.ComponentProps<"p">;

export type ItemActionsProps = React.ComponentProps<"div">;

export type ItemHeaderProps = React.ComponentProps<"div">;

export type ItemFooterProps = React.ComponentProps<"div">;
