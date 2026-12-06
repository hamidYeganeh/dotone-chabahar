import { Button } from "@kit/Button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@kit/Field";
import { SearchInput } from "@kit/SearchInput";
import { ToggleGroup, ToggleGroupItem } from "@kit/ToggleGroup";
import { BriefcaseBusiness, House, MapPin, Plus, Dumbbell } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useStore } from "zustand";
import { TripPlaceResults } from "../components/TripPlaceResults";
import { searchTripPlaces, tripPlaces } from "../data/places";
import type { TripPlace } from "../data/places";
import type { SavedKind, TripStore } from "../store/trip-store";

type PlaceValues = { query: string; selected: TripPlace | null };

const shortcuts = [
  { kind: "home", Icon: House },
  { kind: "work", Icon: BriefcaseBusiness },
  { kind: "favorite", Icon: Dumbbell },
] as const;

export function TripPlaceForm({
  store,
  step,
}: {
  store: TripStore;
  step: "pickup" | "destination";
}) {
  const t = useTranslations("trip.flow");
  const searchId = useId();
  const [panel, setPanel] = useState<"compact" | "search" | "selection">(
    "compact",
  );
  const [resultQuery, setResultQuery] = useState("");
  const expanded = panel !== "compact";
  const [shortcut, setShortcut] = useState<SavedKind | null>(null);
  const [saving, setSaving] = useState(false);
  const previous = useStore(store, (state) => state[step]);
  const camera = useStore(store, (state) => state.camera);
  const busy = useStore(
    store,
    (state) => state.moving || state.locationStatus === "locating",
  );
  const locationFailed = useStore(
    store,
    (state) => state.locationStatus === "failed",
  );
  const saved = useStore(store, (state) => state.saved);
  const recent = useStore(store, (state) => state.recent);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<PlaceValues>({
    defaultValues: { query: previous?.name ?? "", selected: previous },
  });
  const query = useWatch({ control, name: "query" });
  const selected = useWatch({ control, name: "selected" });
  const filter = selected ? resultQuery : query;
  const hasQuery = Boolean(filter.trim());
  const history = !hasQuery && !shortcut && recent.length > 0;
  const savedPlace = shortcut ? saved[shortcut] : undefined;
  const results = hasQuery
    ? searchTripPlaces(filter)
    : shortcut
      ? savedPlace
        ? [savedPlace]
        : []
      : history
        ? recent
        : tripPlaces;

  function select(place: TripPlace) {
    clearErrors();
    setResultQuery(filter);
    setValue("query", place.name);
    setValue("selected", place);
    setPanel("selection");
    camera?.moveTo(place.coordinates, 15);
  }

  function confirm(values: PlaceValues) {
    const state = store.getState();
    const map = state.camera;
    if (!values.selected && values.query.trim()) {
      setError("query", { message: t("chooseResult") });
      return;
    }
    if (
      state.locationStatus === "locating" ||
      (map && (map.isMoving() || state.moving))
    ) {
      setError("query", { message: t("waitForMap") });
      return;
    }
    const coordinates = values.selected?.coordinates ?? map?.getCenter();
    if (!coordinates) {
      setError("query", { message: t("chooseResult") });
      setPanel("search");
      return;
    }
    const other = state[step === "pickup" ? "destination" : "pickup"];
    if (
      other &&
      Math.hypot(
        other.coordinates.lat - coordinates.lat,
        other.coordinates.lng - coordinates.lng,
      ) < 0.00005 &&
      step === "destination"
    ) {
      setError("query", { message: t("samePlace") });
      return;
    }
    state.confirmPlace(
      step,
      values.selected ?? {
        id: `pin-${coordinates.lat}-${coordinates.lng}`,
        name: t("mapPin"),
        coordinates,
      },
    );
  }

  return (
    <form
      data-trip-panel={panel}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.querySelector("input")?.blur();
          setPanel("compact");
        }
      }}
      onSubmit={handleSubmit(confirm)}
      className="flex min-h-0 flex-col gap-theme-sm"
    >
      <button
        type="button"
        aria-label={expanded ? t("showMap") : t("search")}
        aria-expanded={expanded}
        className="mx-auto grid h-6 w-16 shrink-0 place-items-center"
        onClick={() => setPanel(expanded ? "compact" : "search")}
      >
        <span className="h-1 w-8 rounded-full bg-border" />
      </button>
      {step === "destination" && (
        <div className="flex flex-wrap items-center justify-between gap-theme-xs">
          <ToggleGroup
            aria-label={t("saved")}
            value={shortcut ? [shortcut] : []}
            size="sm"
            variant="outline"
            onValueChange={(value) => {
              const kind =
                shortcuts.find(({ kind }) => value.includes(kind))?.kind ??
                null;
              if (kind && saving && selected) {
                store.getState().savePlace(kind, selected);
                setSaving(false);
              }
              setShortcut(kind);
              setPanel("search");
            }}
          >
            {shortcuts.map(({ kind, Icon }) => (
              <ToggleGroupItem
                key={kind}
                value={kind}
                className="h-10 rounded-theme-lg border-border bg-muted/50 aria-pressed:border-secondary"
              >
                <Icon aria-hidden="true" />
                {t(kind)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            color="secondary"
            aria-pressed={saving}
            disabled={!selected}
            onClick={() => {
              setSaving(!saving);
              setShortcut(null);
            }}
          >
            <Plus data-icon="inline-start" />
            {t("add")}
          </Button>
          {saving && (
            <p
              role="status"
              className="basis-full text-xs text-muted-foreground"
            >
              {t("saveHint")}
            </p>
          )}
        </div>
      )}
      <FieldGroup>
        <Field data-invalid={Boolean(errors.query)}>
          <FieldLabel htmlFor={searchId}>{t(step)}</FieldLabel>
          <SearchInput
            id={searchId}
            startIcon={<MapPin aria-hidden="true" />}
            placeholder={t(
              step === "pickup"
                ? "pickupPlaceholder"
                : "destinationPlaceholder",
            )}
            className="focus-within:border-secondary"
            autoComplete="off"
            aria-invalid={Boolean(errors.query)}
            aria-describedby={errors.query ? `${searchId}-error` : undefined}
            {...register("query", {
              onChange: () => {
                clearErrors();
                setValue("selected", null);
                setShortcut(null);
                setSaving(false);
                setPanel("search");
              },
            })}
            onFocus={() => setPanel("search")}
          />
          {errors.query && (
            <FieldError id={`${searchId}-error`}>
              {errors.query.message}
            </FieldError>
          )}
        </Field>
      </FieldGroup>
      {expanded && (
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {history && (
            <p className="mb-theme-xs text-xs text-muted-foreground">
              {t("recent")}
            </p>
          )}
          <TripPlaceResults
            center={camera?.getCenter()}
            query={filter}
            places={results}
            recent={history}
            selectedId={selected?.id}
            onSelect={select}
          />
        </div>
      )}
      {locationFailed && (
        <p role="status" className="text-sm text-destructive">
          {t("locationFailed")}
        </p>
      )}
      <Button
        type="submit"
        shape="rounded"
        className="mt-theme-xs w-full shrink-0"
        disabled={busy}
      >
        {t(step === "pickup" ? "confirmPickup" : "confirmDestination")}
      </Button>
    </form>
  );
}
