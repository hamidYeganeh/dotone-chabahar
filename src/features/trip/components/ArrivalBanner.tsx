import { useEffect, useState } from "react";
import { Fade } from "@animate-ui/react/primitives/effects/fade";
import Image from "next/image";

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

export function TripStatusBanner({ride}: {ride: RideRequest}) {
  const [now,setNow] = useState(Date.now);
  useEffect(()=>{
    if(ride.status !== "assigned") return;
    const timer=setInterval(()=>setNow(Date.now()),500);
    return ()=>clearInterval(timer);
  },[ride.status]);
  if(ride.status !== "assigned") return <TripAdBanner/>;
  const elapsed=now-(ride.assignedAt ?? ride.createdAt);
  const phase=elapsed<30000 ? "eta" : elapsed<45000 ? "arrived" : "travel";
  return <div role="status" className="rounded-theme-lg bg-card p-theme-md shadow-level-1"><Fade key={phase} className="flex items-center justify-between typography-body-sm/Medium">
    {phase==="eta" ? <>???? ?????? ????? ?????? <time>{new Date((ride.assignedAt ?? ride.createdAt)+30000).toLocaleTimeString("fa-IR",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</time></> : phase==="arrived" ? "?????? ???? ? ????? ?????!" : "??? ??? ?? ??? ????? ???"}
  </Fade></div>;
}