import { Menu } from "@base-ui/react/menu";
import { Button } from "@kit/Button";
import type { Map } from "@neshan-maps-platform/maplibre-sdk";
import { AlignCenter, ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export function TripMapControls({ map }: { map: Map | null }) {
  const t = useTranslations("trip");

  function zoomIn() {
    map?.zoomIn();
  }
  function zoomOut() {
    map?.zoomOut();
  }
  const mapOptionsText = t("map.options");
  const zoomInText = t("map.zoomIn");
  const zoomOutText = t("map.zoomOut");
  const backHomeText = t("backHome");
  return (
    <div className="absolute inset-x-4 top-4 flex items-start justify-between">
      <Menu.Root>
        <Menu.Trigger
          render={
            <Button
              aria-label={mapOptionsText}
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
                onClick={zoomIn}
                className="cursor-pointer rounded-theme-md px-3 py-2 data-highlighted:bg-muted data-disabled:opacity-50"
              >
                {zoomInText}
              </Menu.Item>
              <Menu.Item
                disabled={!map}
                onClick={zoomOut}
                className="cursor-pointer rounded-theme-md px-3 py-2 data-highlighted:bg-muted data-disabled:opacity-50"
              >
                {zoomOutText}
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Button
        aria-label={backHomeText}
        render={<Link href="/" transitionTypes={["push", "nav-back"]} />}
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
  );
}
