import { TripActions } from "../components/TripActions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { transition, useTempoTransition } from "@animate-ui/react/utils/motion";
import { ScrollFade } from "@animate-ui/react/primitives/effects/scroll-fade";
import { Empty, EmptyHeader, EmptyTitle, EmptyMedia } from "@kit/Empty";
import { ScrollArea } from "@kit/ScrollArea";
import Image from "next/image";
import { Button } from "@kit/Button";
import { Check, MapPin, Search } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { useRef } from "react";
import { attractions, findAttraction } from "../data/places";

import { useTripStore, useTripStoreApi } from "../store/TripStoreProvider";

function normalize(text: string) {
  return text.trim().replaceAll("ي", "ی").replaceAll("ك", "ک");
}
function highlight(text: string, query: string) {
  const needle = normalize(query);
  if (!needle) return text;
  const source = normalize(text);
  const parts = [];
  let start = 0;
  for (
    let index = source.indexOf(needle);
    index !== -1;
    index = source.indexOf(needle, start)
  ) {
    parts.push(
      text.slice(start, index),
      <span key={index} className="text-secondary">
        {text.slice(index, index + needle.length)}
      </span>,
    );
    start = index + needle.length;
  }
  return [...parts, text.slice(start)];
}
export function TripDestinationForm({
  collapsed = false,
}: {
  collapsed?: boolean;
}) {
  const t = useTranslations("trip");
  const previous = useTripStore((state) => state.destinationPreview);
  const choose = useTripStore((state) => state.chooseDestination);
  const previewDestination = useTripStore((state) => state.previewDestination);
  const fade = useTempoTransition(transition.fade);
  const store = useTripStoreApi();
  const open = useTripStore((s) => s.searchOpen);
  const setOpen = (searchOpen: boolean) =>
    store.setState({ searchOpen, snap: null });
  const confirmButton = useRef<HTMLButtonElement>(null);
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(
      z.object({
        query: z.string(),
        destination: z
          .string()
          .refine(
            (value) => Boolean(findAttraction(value)),
            t("flow.destinationRequired"),
          ),
      }),
    ),
    defaultValues: {
      query: store.getState().searchText || previous?.name || "",
      destination: previous?.id ?? "",
    },
  });
  const query = useWatch({ control, name: "query" });
  const selected = useWatch({ control, name: "destination" });
  function expand() {
    setOpen(true);
  }
  function search(event: React.ChangeEvent<HTMLInputElement>) {
    store.setState({ searchText: event.target.value });
    setValue("destination", "", { shouldValidate: false });
    previewDestination(null);
    expand();
  }
  const field = register("query", { onChange: search });
  const selection = register("destination");
  function pick(event: React.ChangeEvent<HTMLInputElement>) {
    const place = findAttraction(event.currentTarget.value);
    if (place) {
      setValue("destination", place.id, { shouldValidate: true });
      setValue("query", place.name);
      previewDestination(place);
      store.setState({ searchText: "" });
      setOpen(false);
      confirmButton.current?.focus({ preventScroll: true });
    }
  }
  function result(place: (typeof attractions)[number]) {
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
        {selected === place.id ? <Check size={16} /> : <MapPin size={16} />}
        <span>
          <strong className="block typography-body-sm/Medium">
            {highlight(place.name, query)}
          </strong>
          <span className="typography-body-xs text-muted-foreground">
            {highlight(place.address, query)}
            <strong className="mt-1 block text-foreground">
              {place.fare.toLocaleString("fa-IR")} تومان برای هر خودرو
            </strong>
          </span>
        </span>
      </label>
    );
  }
  const searchTerm = selected ? "" : normalize(query.trim());
  const matches = attractions.filter((place) =>
    normalize(place.name + " " + place.address).includes(searchTerm),
  );
  const results = matches.map(result);
  function confirm(values: { destination: string }) {
    const place = findAttraction(values.destination);
    if (place) choose(place);
  }
  const submit = handleSubmit(confirm, expand);
  return (
    <form
      data-search-open={open}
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
          {errors.destination.message}
        </p>
      )}
      <TripActions>
        <Button
          ref={confirmButton}
          type="submit"
          className="w-full rounded-theme-md"
        >
          تأیید مقصد
        </Button>
      </TripActions>
    </form>
  );
}
