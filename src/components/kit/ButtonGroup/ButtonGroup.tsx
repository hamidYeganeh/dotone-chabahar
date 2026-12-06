import { buttonGroupSlots, buttonGroupTextStyles } from "./ButtonGroup.styles";
import type { FC } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import { Separator } from "@kit/Separator";
import type {
  ButtonGroupProps,
  ButtonGroupTextProps,
  ButtonGroupSeparatorProps,
} from "./ButtonGroup.types";
import { buttonGroupVariants } from "./ButtonGroup.styles";
const styles = buttonGroupSlots();

const ButtonGroup: FC<ButtonGroupProps> = (inputProps) => {
  const { className, orientation, ...props } = inputProps;
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  );
};

const ButtonGroupText: FC<ButtonGroupTextProps> = (inputProps) => {
  const { className, render, ...props } = inputProps;
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: buttonGroupTextStyles({ className }),
      },
      props,
    ),
    render,
    state: {
      slot: "button-group-text",
    },
  });
};

const ButtonGroupSeparator: FC<ButtonGroupSeparatorProps> = (inputProps) => {
  const { className, orientation = "vertical", ...props } = inputProps;
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(styles.buttonGroupSeparatorSeparator(), className)}
      {...props}
    />
  );
};

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
};
