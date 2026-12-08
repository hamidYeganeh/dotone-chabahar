"use client";
import { useRouter } from "next/navigation";
import { AuthProfileForm } from "../forms/AuthProfileForm/AuthProfileForm";
import { SignInFormSection } from "../sections/SignInFormSection";
import { SignInHeader } from "../sections/SignInHeader";

export function SignInView({ profile }: { profile: boolean }) {
  const router = useRouter();
  return (
    <section
      dir="rtl"
      aria-labelledby="sign-in-title"
      className="flex min-h-dvh w-full flex-col bg-theme-primary text-theme-white"
    >
      <SignInHeader profile={profile} />
      <div className="flex flex-1 flex-col">
        {profile ? (
          <div className="flex flex-1 rounded-t-theme-2xl bg-background px-theme-lg py-theme-lg text-foreground">
            <AuthProfileForm />
          </div>
        ) : (
          <SignInFormSection
            onNewRider={() => router.replace("/auth/profile")}
          />
        )}
      </div>
    </section>
  );
}
