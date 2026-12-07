"use client";
import { useState } from "react";
import { PageTransition } from "@common/PageTransition";
import { AuthProfileForm } from "../forms/AuthProfileForm/AuthProfileForm";
import { SignInFormSection } from "../sections/SignInFormSection";
import { SignInHeader } from "../sections/SignInHeader";

export function SignInView({ profile }: { profile: boolean }) {
  const [showProfile, setShowProfile] = useState(profile);
  return (
    <section
      dir="rtl"
      aria-labelledby="sign-in-title"
      className="flex min-h-dvh w-full flex-col bg-theme-primary text-theme-white"
    >
      <SignInHeader profile={showProfile} />
      <PageTransition
        effect="slide"
        pageKey={showProfile ? "profile" : "login"}
        className="flex flex-1 flex-col"
      >
        {showProfile ? (
          <div className="flex flex-1 rounded-t-theme-2xl bg-background px-theme-lg py-theme-lg text-foreground">
            <AuthProfileForm />
          </div>
        ) : (
          <SignInFormSection onNewRider={() => setShowProfile(true)} />
        )}
      </PageTransition>
    </section>
  );
}
