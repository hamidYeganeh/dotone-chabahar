import type { ReactNode } from "react";
import { SignInHeader } from "../sections/SignInHeader";

export function AuthLayout({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <main
      aria-labelledby="sign-in-title"
      className="flex min-h-dvh w-full flex-col bg-theme-primary text-theme-white"
    >
      <SignInHeader title={title} description={description} />
      {children}
    </main>
  );
}
