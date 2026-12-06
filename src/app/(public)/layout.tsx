import type { FC, ReactNode } from "react";
import { PageTransition } from "@common/PageTransition";

const PublicLayout: FC<{ children: ReactNode }> = (props) => {
  const { children } = props;
  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl bg-background text-foreground shadow-sm">
      <main className="pt-theme-safe-top pr-theme-safe-right pl-theme-safe-left">
        <PageTransition effect="push">{children}</PageTransition>
      </main>
    </div>
  );
};

export default PublicLayout;
