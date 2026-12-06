import type { useRender } from "@base-ui/react/use-render";
import type { VariantProps } from "tailwind-variants";
import type { Separator } from "@kit/Separator";
import type { buttonGroupVariants } from "./ButtonGroup.styles";
export type ButtonGroupProps = React.ComponentProps<"div"> &
  VariantProps<typeof buttonGroupVariants>;

export type ButtonGroupTextProps = useRender.ComponentProps<"div">;

export type ButtonGroupSeparatorProps = React.ComponentProps<typeof Separator>;
