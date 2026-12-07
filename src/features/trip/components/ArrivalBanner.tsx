import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { etaInterval } from "../data/request";
import type { RideRequest } from "../data/request";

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

export function TripStatusBanner({ ride }: { ride: RideRequest }) {
  const [showAd, setShowAd] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (ride.status !== "assigned") return;
    const timer = setInterval(() => setShowAd((value) => !value), 30_000);
    return () => clearInterval(timer);
  }, [ride.status]);
  if (ride.status !== "assigned") return <TripAdBanner />;
  return (
    <div className="relative h-16 overflow-hidden rounded-theme-lg shadow-level-1">
      <AnimatePresence initial={false}>
        <motion.div
          key={showAd ? "ad" : "eta"}
          className="absolute inset-0"
          initial={{ x: reduce ? 0 : "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: reduce ? 0 : "100%", opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.3, ease: "easeOut" }}
        >
          {showAd ? <TripAdBanner /> : <ArrivalBanner ride={ride} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ArrivalBanner({ ride }: { ride: RideRequest }) {
  const [now, setNow] = useState(ride.createdAt);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (ride.status !== "assigned") return;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      const current = Date.now();
      setNow(current);
      if (current < ride.arrivalAt)
        timer = setTimeout(
          tick,
          etaInterval - ((current - ride.createdAt) % etaInterval),
        );
    }
    tick();
    return () => clearTimeout(timer);
  }, [ride.createdAt, ride.arrivalAt, ride.status]);
  const interval = Math.max(
    0,
    Math.floor((now - ride.createdAt) / etaInterval),
  );
  const minutes = Math.max(
    0,
    Math.ceil(
      (ride.arrivalAt - ride.createdAt - interval * etaInterval) / 60000,
    ),
  );
  const clock = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tehran",
  }).format(ride.arrivalAt);
  const eta =
    minutes === 0
      ? "در انتظار تأیید رسیدن"
      : interval % 2 === 0
        ? clock
        : minutes.toLocaleString("fa-IR") + " دقیقه دیگر";
  return (
    <div
      role="status"
      className="flex h-full items-center justify-between rounded-theme-lg bg-card p-theme-sm shadow-level-1"
    >
      <span className="typography-body-sm text-muted-foreground">
        زمان تقریبی رسیدن راننده
      </span>
      <motion.strong
        key={eta}
        initial={{ opacity: 0, y: reduce ? 0 : 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.15, ease: "easeInOut" }}
        className="typography-body-md/Medium"
      >
        {eta}
      </motion.strong>
    </div>
  );
}
