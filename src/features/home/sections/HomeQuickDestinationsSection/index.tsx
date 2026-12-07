import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

export function HomeQuickDestinationsSection({
  destinations,
  hasPickup,
}: {
  destinations: {
    id: string;
    name: string;
    address: string;
    image: string;
    fare: number;
  }[];
  hasPickup: boolean;
}) {
  const t = useTranslations("home.quick");
  return (
    <section
      aria-labelledby="quick-destinations-title"
      className="flex flex-col gap-theme-sm"
    >
      <h2 id="quick-destinations-title" className="typography-body-md/Medium">
        {t("title")}
      </h2>
      {hasPickup ? (
        <div className="grid grid-cols-2 gap-theme-sm">
          {destinations.map((destination) => (
            <Link
              key={destination.id}
              href={{
                pathname: "/trip",
                query: { destination: destination.id },
              }}
              transitionTypes={["push"]}
              className="relative isolate flex min-h-32 min-w-0 overflow-hidden rounded-theme-xl bg-muted text-white"
            >
              <Image
                src={destination.image}
                alt=""
                fill
                sizes="(max-width: 600px) 48vw, 270px"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/75 to-black/20"
              />
              <div className="relative flex w-full flex-col gap-theme-xs p-theme-sm">
                <div className="flex items-center justify-between">
                  <MapPin aria-hidden size={19} />
                  <ArrowLeft aria-hidden size={15} />
                </div>
                <span className="mt-auto typography-body-sm/Medium">
                  {destination.name}
                </span>
                <span className="typography-body-xs text-white/90">
                  {destination.fare.toLocaleString("fa-IR")} تومان برای هر خودرو
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="typography-body-sm text-muted-foreground">{t("scan")}</p>
      )}
    </section>
  );
}
