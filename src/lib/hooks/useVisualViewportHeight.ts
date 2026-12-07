"use client";

import { useCallback } from "react";

export function useVisualViewportHeight(cssProperty: `--${string}`) {
  return useCallback(
    (element: HTMLElement | null) => {
      const viewport = window.visualViewport;
      if (!element || !viewport) return;

      const previousValue = element.style.getPropertyValue(cssProperty);
      const previousPriority = element.style.getPropertyPriority(cssProperty);

      const updateHeight = () => {
        if (viewport.scale === 1) {
          element.style.setProperty(cssProperty, `${viewport.height}px`);
        }
      };

      updateHeight();
      viewport.addEventListener("resize", updateHeight);
      return () => {
        viewport.removeEventListener("resize", updateHeight);
        element.style.setProperty(cssProperty, previousValue, previousPriority);
      };
    },
    [cssProperty],
  );
}
