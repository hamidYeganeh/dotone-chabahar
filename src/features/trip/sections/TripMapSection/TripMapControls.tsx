import { Menu } from "@base-ui/react/menu";
import { Button } from "@kit/Button";
import { AlignCenter, ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useStore } from "zustand";
import type { TripStore } from "../../store/trip-store";

export function TripMapControls({ store }: { store: TripStore }) {
  const t = useTranslations("trip");
  const camera = useStore(store, (state) => state.camera);
  const step = useStore(store, (state) => state.step);

  function zoomIn() {
    camera?.zoomIn();
  }
  function zoomOut() {
    camera?.zoomOut();
  }
  const mapOptionsText = t("map.options");
  const zoomInText = t("map.zoomIn");
  const zoomOutText = t("map.zoomOut");
  const backHomeText = t("backHome");
  return (
    <div className="pointer-events-none absolute inset-x-theme-md top-theme-md flex items-start justify-between gap-theme-sm group-has-[[data-trip-panel=search]]/trip:hidden">
      <Menu.Root>
        <Menu.Trigger
          disabled={!camera}
          render={
            <Button
              aria-label={mapOptionsText}
              color="neutral"
              shape="rounded"
              isIconOnly
              size="md"
              className="pointer-events-auto bg-background hover:bg-muted"
            />
          }
        >
          <AlignCenter aria-hidden="true" className="size-5" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner sideOffset={8} align="start" className="z-50">
            <Menu.Popup className="rounded-theme-lg border bg-popover p-1 typography-body-sm text-popover-foreground shadow-level-2">
              <Menu.Item
                onClick={zoomIn}
                className="cursor-pointer rounded-theme-md px-3 py-2 data-highlighted:bg-muted data-disabled:opacity-50"
              >
                {zoomInText}
              </Menu.Item>
              <Menu.Item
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
        aria-label={step === "pickup" ? backHomeText : t("flow.back")}
        render={
          step === "pickup" ? (
            <Link href="/" transitionTypes={["push", "nav-back"]} />
          ) : undefined
        }
        nativeButton={step !== "pickup"}
        onClick={step === "pickup" ? undefined : store.getState().back}
        color="neutral"
        shape="rounded"
        isIconOnly
        size="md"
        className="pointer-events-auto bg-background hover:bg-muted"
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
      </Button>
    </div>
  );
}
