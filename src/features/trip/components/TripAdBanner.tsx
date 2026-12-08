import Image from "next/image";

export function TripAdBanner() {
  return (
    <div className="relative isolate flex h-16 items-center overflow-hidden rounded-theme-lg bg-neutral-900 px-theme-sm text-white shadow-level-1">
      <Image
        alt=""
        fill
        unoptimized
        src="/home/chabahar-coast.webp"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-l from-black/85 via-black/55 to-transparent" />
      <div className="flex flex-col gap-0.5">
        <span className="typography-body-xs text-white/85">تبلیغات</span>
        <strong className="typography-body-sm/Medium">
          چابهار را با دات‌وان بگردید
        </strong>
      </div>
    </div>
  );
}
