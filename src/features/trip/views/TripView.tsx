"use client";

import { Menu } from "@base-ui/react/menu";
import { NeshanMap } from "@common/NeshanMap";
import { Button } from "@kit/Button";
import { Card } from "@kit/Card";
import { SearchInput } from "@kit/SearchInput";
import { ENV } from "@lib/env";
import type { TripMode } from "@lib/trip-mode";
import type { Map } from "@neshan-maps-platform/maplibre-sdk";
import {
  AlignCenter,
  ArrowLeft,
  LocateFixed,
  MapPin,
  MapPinCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useEffect, useState } from "react";

const chabahar = [60.643, 25.292] as const;

export const TripView = ({ mode }: { mode: TripMode }) => {
  const t = useTranslations("trip");
  const [map, setMap] = useState<Map | null>(null);
  const [pickup, setPickup] = useState<{
    lng: number;
    lat: number;
    label: string;
  } | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationFailed, setLocationFailed] = useState(false);

  useEffect(() => {
    if (!map) return;
    const clearPickup = () => setPickup(null);
    map.on("movestart", clearPickup);
    return () => {
      map.off("movestart", clearPickup);
    };
  }, [map]);

  const locate = () => {
    if (!map || !navigator.geolocation) {
      setLocationFailed(true);
      return;
    }

    setLocationFailed(false);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        map.easeTo({ center: [coords.longitude, coords.latitude], zoom: 16 });
      },
      () => {
        setLocating(false);
        setLocationFailed(true);
      },
      { timeout: 10000 },
    );
  };

  return (
    <section
      aria-label={t(mode)}
      className="relative isolate flex h-[calc(100dvh-var(--spacing-theme-safe-top))] flex-col bg-muted"
    >
      <div className="contents">
        <NeshanMap
          apiKey={ENV.neshan.apiKey}
          center={chabahar}
          zoom={12}
          showNavigation={false}
          onReady={setMap}
          className="absolute inset-0 bg-[color-mix(in_srgb,var(--muted)_50%,var(--border))]"
          labels={{
            title: t("mapTitle"),
            zoomIn: t("zoomIn"),
            zoomOut: t("zoomOut"),
            unavailable: t("mapUnavailable"),
            loading: t("mapLoading"),
            error: t("mapError"),
          }}
        />

        <div className="absolute inset-x-4 top-4 flex items-start justify-between">
          <Menu.Root>
            <Menu.Trigger
              render={
                <Button
                  aria-label={t("mapOptions")}
                  color="neutral"
                  shape="rounded"
                  isIconOnly
                  size="md"
                  className="bg-background hover:bg-muted"
                />
              }
            >
              <AlignCenter aria-hidden="true" className="size-5" />
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner sideOffset={8} align="start" className="z-50">
                <Menu.Popup className="rounded-theme-lg border bg-popover p-1 typography-body-sm text-popover-foreground shadow-level-2">
                  <Menu.Item
                    disabled={!map}
                    onClick={() => map?.zoomIn()}
                    className="cursor-pointer rounded-theme-md px-3 py-2 data-highlighted:bg-muted data-disabled:opacity-50"
                  >
                    {t("zoomIn")}
                  </Menu.Item>
                  <Menu.Item
                    disabled={!map}
                    onClick={() => map?.zoomOut()}
                    className="cursor-pointer rounded-theme-md px-3 py-2 data-highlighted:bg-muted data-disabled:opacity-50"
                  >
                    {t("zoomOut")}
                  </Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
          <Button
            aria-label={t("backHome")}
            render={<Link href="/" />}
            nativeButton={false}
            color="neutral"
            shape="rounded"
            isIconOnly
            size="md"
            className="bg-background hover:bg-muted"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </Button>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-info/10 text-theme-info-950"
        >
          {pickup ? (
            <MapPinCheck className="size-5 stroke-[2.5]" />
          ) : (
            <LocateFixed className="size-5 stroke-[2.5]" />
          )}
        </div>
      </div>
      <div className="relative mt-auto">
        <Button
          aria-label={t("currentLocation")}
          color="neutral"
          shape="rounded"
          isIconOnly
          size="md"
          className="absolute bottom-full left-4 mb-4 bg-background hover:bg-muted"
          onClick={locate}
          isPending={locating}
          disabled={!map}
        >
          <LocateFixed aria-hidden="true" className="size-5" />
        </Button>

        <Card className="relative gap-0 rounded-t-theme-2xl rounded-b-none p-theme-md pb-[calc(var(--spacing-theme-md)+var(--spacing-theme-safe-bottom))] shadow-none ring-0">
          <div
            aria-hidden="true"
            className="mx-auto mb-theme-lg h-1 w-8 rounded-full bg-muted"
          />
          <form
            className="flex flex-col"
            onSubmit={(event) => {
              event.preventDefault();
              if (!map) return;
              const { lng, lat } = map.getCenter();
              const label = new FormData(event.currentTarget).get("pickup");
              setPickup({
                lng,
                lat,
                label: typeof label === "string" ? label.trim() : "",
              });
            }}
          >
            <label
              htmlFor="trip-pickup"
              className="mb-theme-xs px-theme-sm typography-body-sm/Medium"
            >
              {t("selectPickup")}
            </label>
            <SearchInput
              color="default"
              startIcon={<MapPin />}
              id="trip-pickup"
              name="pickup"
              placeholder={t("pickupPlaceholder")}
              onChange={() => setPickup(null)}
            />
            {locationFailed && (
              <p role="status" className="mt-theme-xs text-destructive">
                {t("locationError")}
              </p>
            )}
            <Button
              type="submit"
              shape="rounded"
              size="md"
              className="mt-theme-md"
              disabled={!map}
            >
              {pickup ? t("pickupConfirmed") : t("confirmPickup")}
            </Button>
            <p role="status" className="sr-only">
              {pickup &&
                [t("pickupConfirmed"), pickup.label].filter(Boolean).join("، ")}
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
};
