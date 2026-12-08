"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { riderAuthHref } from "../data/continuation";
import { useRiderSession } from "../data/rider-session";

export function RiderAccess({
  access,
  continueTo = "/",
  children,
}: {
  access: "sign-in" | "profile" | "registered";
  continueTo?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const t = useTranslations("auth.service");
  const session = useRiderSession();
  const [wasOnSignIn, setWasOnSignIn] = useState(false);
  if (access === "sign-in" && session.status === "signed-out" && !wasOnSignIn) {
    setWasOnSignIn(true);
  }
  let redirectTo: string | undefined;

  if (session.status === "signed-out" && access !== "sign-in") {
    redirectTo = riderAuthHref("sign-in", continueTo);
  }
  if (
    session.status === "signed-in" &&
    (access === "sign-in" || (access === "registered" && !session.profile))
  ) {
    redirectTo = riderAuthHref("profile", continueTo);
  }

  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  useEffect(() => {
    if (access === "sign-in" && session.status === "signed-out") {
      router.prefetch(riderAuthHref("profile", continueTo));
    }
  }, [access, continueTo, router, session.status]);

  if (session.status === "unavailable") {
    return (
      <p role="alert" className="p-theme-lg">
        {t("storageUnavailable")}
      </p>
    );
  }
  // Keep the submitted OTP screen available for the route's outgoing snapshot.
  const leavingSignIn = access === "sign-in" && wasOnSignIn;
  if (session.status === "loading" || (redirectTo && !leavingSignIn)) {
    return (
      <p
        role="status"
        className="grid min-h-dvh place-items-center bg-background p-theme-lg text-center text-muted-foreground"
      >
        {t("loading")}
      </p>
    );
  }
  return children;
}
