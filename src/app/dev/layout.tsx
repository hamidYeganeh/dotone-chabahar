import type { ReactNode } from "react";

export default function DevLayout({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-xl">{children}</div>;
}
