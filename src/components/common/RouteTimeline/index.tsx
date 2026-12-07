import Image from "next/image";
import { MapPin } from "lucide-react";

type RouteStop = { label: string; name: string; address: string };

export function RouteTimeline({
  origin,
  destination,
  distance,
  label,
}: {
  origin: RouteStop;
  destination?: RouteStop;
  distance?: string;
  label?: string;
}) {
  return (
    <div
      aria-label={label}
      className="grid grid-cols-[auto_1fr] items-center gap-x-theme-sm gap-y-theme-sm"
    >
      <div
        aria-hidden
        className="row-span-3 flex w-5 flex-col items-center self-stretch py-theme-sm"
      >
        <span className="size-2 rounded-full border-2 border-current" />
        <span className="my-theme-2xs flex w-0.5 flex-1 items-center justify-center rounded-full bg-linear-to-b from-transparent to-current">
          <Image
            src="/home/track-car.webp"
            width={68}
            height={144}
            alt=""
            className="h-theme-lg w-auto max-w-none shrink-0"
          />
        </span>
        <MapPin className="size-5" />
      </div>
      <RouteStopText stop={origin} />
      <p className="typography-body-xs/Medium text-distance-foreground">
        {distance}
      </p>
      {destination ? <RouteStopText stop={destination} /> : <div />}
    </div>
  );
}

function RouteStopText({ stop }: { stop: RouteStop }) {
  return (
    <div className="grid gap-theme-2xs">
      <p className="typography-body-sm/Medium">
        <span className="sr-only">{stop.label} </span>
        {stop.name}
      </p>
      <p className="typography-body-xs/Medium text-muted-foreground">
        {stop.address}
      </p>
    </div>
  );
}
