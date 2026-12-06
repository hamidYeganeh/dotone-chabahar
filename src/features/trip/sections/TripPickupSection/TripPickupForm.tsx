import { Button } from "@kit/Button";
import { SearchInput } from "@kit/SearchInput";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { useStore } from "zustand";
import type { TripStore } from "../../store/trip-store";

type PickupValues = { pickup: string };

export function TripPickupForm({ store }: { store: TripStore }) {
  const t = useTranslations("trip");
  const map = useStore(store, function select(state) {
    return state.map;
  });
  const pickup = useStore(store, function select(state) {
    return state.pickup;
  });
  const locationFailed = useStore(store, function select(state) {
    return state.locationStatus === "failed";
  });
  const { register, handleSubmit } = useForm<PickupValues>({
    defaultValues: { pickup: "" },
  });

  function confirmPickup({ pickup }: PickupValues) {
    const { map, setPickup } = store.getState();
    if (!map) return;
    const { lng, lat } = map.getCenter();
    setPickup({ lng, lat, label: pickup.trim() });
  }

  function clearPickup() {
    store.getState().setPickup(null);
  }
  const pickupField = register("pickup", { onChange: clearPickup });
  const onSubmit = handleSubmit(confirmPickup);
  const buttonLabel = pickup ? t("pickup.confirmed") : t("pickup.confirm");
  const status =
    pickup && [t("pickup.confirmed"), pickup.label].filter(Boolean).join("، ");
  const selectPickupText = t("pickup.label");
  const pickupPlaceholderText = t("pickup.placeholder");
  const locationErrorText = t("location.error");
  return (
    <form className="flex flex-col" onSubmit={onSubmit}>
      <label
        htmlFor="trip-pickup"
        className="mb-theme-xs px-theme-sm typography-body-sm/Medium"
      >
        {selectPickupText}
      </label>
      <SearchInput
        {...pickupField}
        color="default"
        startIcon={<MapPin />}
        id="trip-pickup"
        placeholder={pickupPlaceholderText}
      />
      {locationFailed && (
        <p role="status" className="mt-theme-xs text-destructive">
          {locationErrorText}
        </p>
      )}
      <Button
        type="submit"
        shape="rounded"
        size="md"
        className="mt-theme-md"
        disabled={!map}
      >
        {buttonLabel}
      </Button>
      <p role="status" className="sr-only">
        {status}
      </p>
    </form>
  );
}
