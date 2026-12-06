import { SignInFormSection } from "../sections/SignInFormSection";
import { SignInHeader } from "../sections/SignInHeader";

export function SignInView() {
  return (
    <section
      aria-labelledby="sign-in-title"
      className="flex min-h-dvh w-full flex-col bg-theme-primary text-theme-white"
    >
      <SignInHeader />
      <SignInFormSection />
    </section>
  );
}
