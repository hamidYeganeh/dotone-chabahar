import { useState } from "react";
import Image from "next/image";
import { UserRound, CarFront } from "lucide-react";
import { AssignedCarImage } from "./AssignedCarImage";
import { VehiclePlate } from "./VehiclePlate";
import type { Driver } from "../data/request";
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

export function DriverDetails({
  carCount,
  driver,
  service,
}: {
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
