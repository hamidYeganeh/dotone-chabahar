"use client";

import { useTranslations } from "next-intl";
import { AuthLayout } from "../components/AuthLayout";
import { useRiderSession } from "../data/rider-session";
import { AuthProfileForm } from "../forms/AuthProfileForm/AuthProfileForm";

export function ProfileView({ continueTo }: { continueTo: string }) {
  const t = useTranslations("auth.profile");
  const session = useRiderSession();
  if (session.status !== "signed-in") return null;

  const { phone, profile } = session;
  return (
    <AuthLayout title={t("accountTitle")}>
      <div className="flex flex-1 flex-col rounded-t-theme-2xl bg-background px-theme-lg pt-theme-lg pb-[calc(var(--spacing-theme-lg)+var(--spacing-theme-safe-bottom))] text-foreground">
        <AuthProfileForm
          key={phone}
          profile={profile}
          continueTo={continueTo}
        />
      </div>
    </AuthLayout>
  );
}
