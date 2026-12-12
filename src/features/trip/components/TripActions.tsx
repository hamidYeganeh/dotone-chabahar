import type { PropsWithChildren } from "react";

export function TripActions({ children }: PropsWithChildren) {
  return (
    <footer className="sticky bottom-0 z-10 mt-auto grid shrink-0 auto-cols-fr grid-flow-col items-center gap-theme-xs bg-card pt-1">
      {children}
    </footer>
  );
}
