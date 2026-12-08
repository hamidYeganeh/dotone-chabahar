import { ProfileView, RiderAccess, riderContinuation } from "@features/auth";
import { getTranslations } from "next-intl/server";

export async function generateMetadata() {
  const t = await getTranslations("auth.profile");
  return { title: t("accountTitle") };
}

export default async function Page({
  searchParams,
}: PageProps<"/auth/profile">) {
  const { next } = await searchParams;
  const continueTo = riderContinuation(next);
  return (
    <RiderAccess access="profile" continueTo={continueTo}>
      <ProfileView continueTo={continueTo} />
    </RiderAccess>
  );
}
