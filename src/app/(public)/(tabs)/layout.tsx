import type { ReactNode } from "react";
import { BottomNavigation } from "@common/BottomNavigation";

export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="pb-theme-bottom-navigation">{children}</div>
      <BottomNavigation />
    </>
  );
}
