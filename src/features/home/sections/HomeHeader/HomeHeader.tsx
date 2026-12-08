import { Logo } from "@common/Logo";
import { UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export function HomeHeader() {
  const t = useTranslations("navigation");
  return (
    <div className="relative isolate bg-linear-to-b from-secondary/15 to-background to-[190px] px-theme-md before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-full before:bg-[url('/home/clouds.svg')] before:bg-size-[100%_100%] before:bg-no-repeat">
      <div className="relative grid h-24 place-items-center">
        <Logo />
        <Link
          href="/auth/profile"
          aria-label={t("profile")}
          className="absolute end-0 grid size-11 place-items-center rounded-full border bg-background text-foreground"
        >
          <UserRound aria-hidden size={20} />
        </Link>
      </div>
    </div>
  );
}
