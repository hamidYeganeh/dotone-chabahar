"use client";

import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { Button } from "@kit/Button";
import { hotels } from "../data/places";
import type { TripPlace } from "../data/places";

export function HotelQrCodes() {
  const [origin, setOrigin] = useState("");
  const [open, setOpen] = useState(false);
  function toggle() {
    setOrigin(window.location.origin);
    setOpen(!open);
  }
  function card(hotel: TripPlace) {
    const url = new URL("/auth/sign-in", origin);
    url.searchParams.set("hotel", hotel.id);
    return (
      <figure
        key={hotel.id}
        className="rounded-theme-lg border bg-white p-theme-sm text-center text-black"
      >
        <QRCodeSVG
          value={url.href}
          marginSize={4}
          size={160}
          className="mx-auto max-w-full"
          title={hotel.name}
        />
        <figcaption className="typography-body-sm/Medium">
          {hotel.name}
        </figcaption>
      </figure>
    );
  }
  const cards = origin ? hotels.map(card) : [];
  return (
    <section className="t-acc" data-open={open}>
      <Button
        type="button"
        onClick={toggle}
        variant="outlined"
        aria-expanded={open}
        aria-controls="hotel-qr-list"
      >
        کد QR هتل‌ها
      </Button>
      <div id="hotel-qr-list" className="t-acc-panel" inert={!open}>
        <div className="t-acc-panel-inner">
          <div className="grid grid-cols-2 gap-theme-xs pt-theme-xs">
            {cards}
          </div>
        </div>
      </div>
    </section>
  );
}
