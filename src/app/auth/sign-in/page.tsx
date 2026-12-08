import { RiderAccess, SignInView, riderContinuation } from "@features/auth";
import { getTranslations } from "next-intl/server";
export async function generateMetadata() {
  const t = await getTranslations("auth");
  return { title: t("header.title") };
}

export default async function Page({
  searchParams,
}: PageProps<"/auth/sign-in">) {
  const { hotel, destination, next } = await searchParams;
  const entry = new URLSearchParams();
  if (typeof hotel === "string") entry.set("hotel", hotel);
  if (typeof destination === "string") entry.set("destination", destination);
  const continueTo =
    next === undefined && entry.size
      ? (entry.has("destination") ? "/trip?" : "/?") + entry
      : riderContinuation(next);
  return (
    <RiderAccess access="sign-in" continueTo={continueTo}>
      <SignInView />
    </RiderAccess>
  );
}
