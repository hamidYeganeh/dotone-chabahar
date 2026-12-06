import { Button } from "@kit/Button";
import { useTranslations } from "next-intl";
import { useStore } from "zustand";
import type { TripStore } from "../../store/trip-store";

export function TripPickupForm({ store }: { store: TripStore }) {
  const t = useTranslations("trip");
  const pickup = useStore(store, (state) => state.pickup);
  const canConfirm = useStore(
    store,
    (state) =>
      Boolean(state.camera) &&
      !state.moving &&
      state.locationStatus !== "locating",
  );
  const locationFailed = useStore(
    store,
    (state) => state.locationStatus === "failed",
  );
  const { confirmPickup } = store.getState();

  return (
    <section aria-labelledby="trip-pickup-title" className="flex flex-col">
      <h2 id="trip-pickup-title" className="typography-body-sm/Medium">
        {t("pickup.label")}
      </h2>
      <p className="mt-theme-xs typography-body-sm text-muted-foreground">
        {t("pickup.instructions")}
      </p>
      <p role="status" className="typography-body-sm text-destructive">
        {locationFailed && t("location.error")}
      </p>
      <Button
        type="button"
        shape="rounded"
        size="md"
        className="mt-theme-md"
        aria-disabled={pickup ? true : undefined}
        disabled={!canConfirm}
        onClick={() => {
          if (!pickup) confirmPickup();
        }}
      >
        {pickup ? t("pickup.confirmed") : t("pickup.confirm")}
      </Button>
      <p role="status" className="sr-only">
        {pickup && t("pickup.confirmed")}
      </p>
    </section>
  );
}
