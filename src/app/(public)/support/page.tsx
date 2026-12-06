import type { FC, PropsWithChildren } from "react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
export async function generateMetadata() {
  const t = await getTranslations("navigation");
  return { title: t("support") };
}
const Page: FC<PropsWithChildren> = () => {
  const t = useTranslations("navigation");
  return <h1 className="px-4 py-13 text-2xl font-bold">{t("support")}</h1>;
};

export default Page;
