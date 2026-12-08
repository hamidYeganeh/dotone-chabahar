import { useEffect, useState } from "react";
import { Fade } from "@animate-ui/react/primitives/effects/fade";
import Image from "next/image";
import { UserRound, CarFront } from "lucide-react";
import { SlidingNumber } from "@kit/SlidingNumber";
import { AssignedCarImage } from "./AssignedCarImage";
import { VehiclePlate } from "./VehiclePlate";
import type { Driver } from "../data/request";
import {
  driverArrivalDelay,
  tripStartDelay,
  tripEndDelay,
} from "../data/request";
import { type ServiceId } from "../data/services";

export function DriverAvatar({
  src,
  compact = false,
}: {
  src?: string;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span
      data-compact={compact || undefined}
      className="relative grid size-13 shrink-0 place-items-center overflow-hidden rounded-theme-md bg-muted data-compact:size-10"
    >
      {src && !failed ? (
        <Image
          src={src}
          fill
          unoptimized
          alt=""
          sizes="52px"
          className="object-cover"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        <UserRound aria-hidden size={22} />
      )}
    </span>
  );
}

function ArrivalCountdown({ deadline }: { deadline: number }) {
  const [seconds, setSeconds] = useState(() =>
    Math.max(0, Math.ceil((deadline - Date.now()) / 1000)),
  );
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      clearTimeout(timer);
      if (document.hidden) return;
      const remaining = Math.max(0, deadline - Date.now());
      const next = Math.ceil(remaining / 1000);
      setSeconds(next);
      if (next > 0) timer = setTimeout(tick, remaining - (next - 1) * 1000);
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [deadline]);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return (
    <time
      role="timer"
      dir="ltr"
      dateTime={`PT${minutes}M${remainder}S`}
      className="mt-1 block text-base leading-none font-semibold text-foreground"
    >
      <span className="sr-only">
        {minutes.toLocaleString("fa-IR")} دقیقه و{" "}
        {remainder.toLocaleString("fa-IR")} ثانیه
      </span>
      <span aria-hidden>
        <SlidingNumber value={minutes} minimumDigits={2} />
        :
        <SlidingNumber value={remainder} minimumDigits={2} />
      </span>
    </time>
  );
}

function ArrivalEstimate({ assignedAt }: { assignedAt: number }) {
  const [now, setNow] = useState(Date.now);
  const driverArrivalAt = assignedAt + driverArrivalDelay;
  const tripStartsAt = assignedAt + tripStartDelay;
  const phase =
    now < driverArrivalAt
      ? "pickup"
      : now < tripStartsAt
        ? "arrived"
        : "destination";
  const nextChange = phase === "pickup" ? driverArrivalAt : tripStartsAt;
  useEffect(() => {
    if (phase === "destination") return;
    const timer = setTimeout(
      () => setNow(Date.now()),
      Math.max(0, nextChange - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [phase, nextChange]);

  const eta = phase === "pickup" ? driverArrivalAt : assignedAt + tripEndDelay;
  return (
    <div className="ms-auto shrink-0 text-end text-xs text-muted-foreground">
      <Fade key={phase}>
        {phase === "arrived" ? (
          <strong role="status" className="text-sm text-foreground">
            راننده رسید
          </strong>
        ) : (
          <>
            {phase === "pickup"
              ? "زمان تقریبی رسیدن راننده"
              : "زمان تقریبی رسیدن به مقصد"}
            <ArrivalCountdown deadline={eta} />
          </>
        )}
      </Fade>
    </div>
  );
}

export function DriverDetails({
  assignedAt,
  carCount,
  driver,
  service,
}: {
  assignedAt: number;
  carCount: number;
  driver: Driver;
  service: ServiceId;
}) {
  return (
    <section aria-label="مشخصات راننده" className="flex flex-col gap-theme-md">
      <header className="flex items-center gap-theme-sm">
        <DriverAvatar key={driver.avatarUrl} src={driver.avatarUrl} />
        <div>
          <h2 className="typography-body-md/Medium">{driver.name}</h2>
          <p className="typography-body-xs text-muted-foreground">
            {driver.code ? (
              <>
                کد راننده: <bdi>{driver.code}</bdi>
              </>
            ) : driver.isDemo ? (
              "برنامه نویس"
            ) : (
              "راننده سفر شما"
            )}
          </p>
        </div>
        <ArrivalEstimate key={assignedAt} assignedAt={assignedAt} />
      </header>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-theme-sm gap-y-theme-xs">
        <AssignedCarImage service={service} />
        <div className="justify-self-end">
          <VehiclePlate value={driver.plate} />
        </div>
        <p className="typography-body-sm/Medium">{driver.car}</p>
        <p className="flex items-center gap-theme-xs typography-body-xs whitespace-nowrap text-muted-foreground">
          <CarFront aria-hidden size={16} /> {carCount.toLocaleString("fa-IR")}{" "}
          خودرو
        </p>
      </div>
    </section>
  );
}
