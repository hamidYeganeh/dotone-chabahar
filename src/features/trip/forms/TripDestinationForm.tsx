import { AnimatePresence, motion } from "motion/react";
import { transition, useTempoTransition } from "@animate-ui/react/utils/motion";
import { ScrollFade } from "@animate-ui/react/primitives/effects/scroll-fade";
import { Empty, EmptyHeader, EmptyTitle, EmptyMedia } from "@kit/Empty";
import { ScrollArea } from "@kit/ScrollArea";
import Image from "next/image";
import { Button } from "@kit/Button";
import { MapPin, Search } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import { attractions, findAttraction } from "../data/places";
import type { TripPlace } from "../data/places";
import { useTripStore } from "../store/TripStoreProvider";

function normalize(text: string) {
  return text.trim().replaceAll("ي", "ی").replaceAll("ك", "ک");
}
export function TripDestinationForm({
  collapsed = false,
}: {
  collapsed?: boolean;
}) {
  const previous = useTripStore((state) => state.destination);
  const choose = useTripStore((state) => state.chooseDestination);
  const preview = useTripStore((state) => state.destinationPreview);
  const previewDestination = useTripStore((state) => state.previewDestination);
  const fade = useTempoTransition(transition.fade);
  const [open, setOpen] = useState(false);
  const confirmButton = useRef<HTMLButtonElement>(null);
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      query: previous?.name ?? "",
      destination: previous?.id ?? "",
    },
  });
  useEffect(() => {
    if (preview?.id !== "map") return;
    setValue("query", preview.address || preview.name);
    setValue("destination", preview.id, { shouldValidate: true });
  }, [preview, setValue]);
  const query = useWatch({ control, name: "query" });
  const selected = useWatch({ control, name: "destination" });
  function expand() {
    setOpen(true);
  }
  function search() {
    setValue("destination", "");
    previewDestination(null);
    expand();
  }
  const field = register("query", { onChange: search });
  const selection = register("destination", { required: true });
  function pick(event: React.ChangeEvent<HTMLInputElement>) {
    const place = findAttraction(event.currentTarget.value);
    if (place) {
      setValue("destination", place.id, { shouldValidate: true });
      setValue("query", place.name);
      previewDestination(place);
      setOpen(false);
      confirmButton.current?.focus({ preventScroll: true });
    }
  }
  function result(place: TripPlace) {
    return (
      <label
        key={place.id}
        className="flex cursor-pointer items-start gap-theme-sm rounded-theme-md border bg-muted/40 p-theme-sm focus-within:ring-2 has-checked:border-secondary"
      >
        <input
          type="radio"
          name={selection.name}
          value={place.id}
          checked={selected === place.id}
          onChange={pick}
          className="sr-only"
        />
        <MapPin size={16} />
        <span>
          <strong className="block typography-body-sm/Medium">
            {place.name}
          </strong>
          <span className="typography-body-xs text-muted-foreground">
            {place.address}
          </span>
        </span>
      </label>
    );
  }
  const matches = attractions.filter(
    (place) =>
      selected ||
      normalize(place.name + " " + place.address).includes(normalize(query)),
  );
  const results = matches.map(result);
  function confirm(values: { destination: string }) {
    const place =
      values.destination === "map"
        ? preview
        : findAttraction(values.destination);
    if (place) choose(place);
  }
  const submit = handleSubmit(confirm, expand);
  return (
    <form
      data-search-open={open && preview?.id !== "map" && preview?.id !== "map"}
      onSubmit={submit}
      className="flex h-full flex-col gap-theme-sm"
    >
      <label htmlFor="trip-destination" className="typography-body-md/Medium">
        مقصد را مشخص کنید
      </label>
      <div className="flex items-center gap-theme-xs rounded-theme-md border px-theme-sm focus-within:border-secondary">
        <MapPin size={17} />
        <input
          id="trip-destination"
          {...field}
          autoComplete="off"
          onFocus={expand}
          placeholder="مقصد گردشگری را جست‌وجو کنید"
          className="min-w-0 flex-1 py-theme-xs typography-body-sm outline-none"
        />
        <Search size={16} />
      </div>
      <AnimatePresence initial={false}>
        {!collapsed && open && (
          <motion.div
            key="results"
            className="flex min-h-0 flex-1 flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: fade }}
            exit={{ opacity: 0, transition: fade }}
          >
            {results.length ? (
              <ScrollArea
                className="min-h-0 flex-1"
                renderViewport={
                  <ScrollFade orientation="vertical" size={12} blur={0} />
                }
              >
                <fieldset className="grid gap-theme-xs pe-3">
                  <legend className="sr-only">مکان‌های گردشگری چابهار</legend>
                  {results}
                </fieldset>
              </ScrollArea>
            ) : (
              <Empty role="status" className="min-h-0 flex-1 overflow-y-auto">
                <EmptyHeader>
                  <EmptyMedia>
                    <Image
                      src="/home/destination-empty.webp"
                      width={420}
                      height={280}
                      sizes="144px"
                      alt=""
                      className="h-auto w-36"
                    />
                  </EmptyMedia>
                  <EmptyTitle>مقصدی پیدا نشد.</EmptyTitle>
                </EmptyHeader>
              </Empty>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {errors.destination && (
        <p role="alert" className="typography-body-xs">
          یک مقصد را انتخاب کنید.
        </p>
      )}
      <Button
        ref={confirmButton}
        type="submit"
        disabled={preview?.id === "map" && !preview.address}
        className="mt-auto w-full shrink-0 rounded-theme-md"
      >
        تأیید مقصد
      </Button>
    </form>
  );
}
