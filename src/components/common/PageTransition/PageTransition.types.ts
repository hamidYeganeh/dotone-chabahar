import type * as React from "react";
export type PageTransitionProps = React.ComponentProps<"div"> & {
  effect?: PageTransitionEffect;
  pageKey?: React.Key;
};
export type PageTransitionSharedProps = React.ComponentProps<"div"> & {
  name: string;
};

export type PageTransitionEffect =
  | "fade"
  | "slide"
  | "push"
  | "zoom"
  | "iris"
  | "wipe"
  | "bands"
  | "stack"
  | "flow"
  | "chop"
  | "random";
