import { getTranslations } from "next-intl/server";

export default async function TripPage({ searchParams }: PageProps<"/trip">) {
  const { mode } = await searchParams;
  const t = await getTranslations("home.modes");

  return (
    <h1 className="px-theme-md py-theme-lg typography-heading-h4">
      {t(mode === "standard" || mode === "hourly" ? mode : "label")}
    </h1>
  );
}
