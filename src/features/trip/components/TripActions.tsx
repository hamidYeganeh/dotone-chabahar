import type { PropsWithChildren } from "react";

export function TripActions({ children }: PropsWithChildren) {
  return (
    <footer className="sticky bottom-0 z-10 mt-auto flex shrink-0 items-center gap-2 bg-card pt-1">
      {children}
    </footer>
  );
}
