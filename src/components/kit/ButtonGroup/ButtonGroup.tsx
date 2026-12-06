import { buttonGroupSlots, buttonGroupTextStyles } from "./ButtonGroup.styles";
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

function ButtonGroup(inputProps: ButtonGroupProps) {
  const { className, orientation, ...props } = inputProps;
  const divClassName = cn(buttonGroupVariants({ orientation }), className);
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={divClassName}
      {...props}
    />
  );
}

function ButtonGroupText(inputProps: ButtonGroupTextProps) {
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
}

function ButtonGroupSeparator(inputProps: ButtonGroupSeparatorProps) {
  const { className, orientation = "vertical", ...props } = inputProps;
  const separatorClassName = cn(
    styles.buttonGroupSeparatorSeparator(),
    className,
  );
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={separatorClassName}
      {...props}
    />
  );
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
};
