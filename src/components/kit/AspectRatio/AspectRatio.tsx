import type { ComponentProps, CSSProperties } from "react";
import { aspectRatioStyles } from "./AspectRatio.styles";
const styles = aspectRatioStyles();

function AspectRatio({
  ratio,
  className,
  style,
  ...props
}: ComponentProps<"div"> & { ratio: number }) {
  const divClassName = styles.root({ className });
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          ...style,
          "--ratio": ratio,
        } as CSSProperties
      }
      className={divClassName}
      {...props}
    />
  );
}

export { AspectRatio };
