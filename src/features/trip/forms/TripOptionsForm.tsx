import { TripActions } from "../components/TripActions";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Clock3, CarFront, X, Timer, CalendarClock } from "lucide-react";
import { services } from "../data/services";
import { RollingCounter } from "@kit/RollingCounter";
import { SlidingNumber } from "@kit/SlidingNumber";
import { AdaptiveSlider } from "@/components/ui/adaptive-slider";
import { Button } from "@kit/Button";
import { TripButton } from "../components/TripButton";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
  SheetTrigger,
} from "@kit/Sheet";
import { arrivalSlots, arrivalTime, bookingSchema } from "../data/booking";
import { useTripStore, useTripStoreApi } from "../store/TripStoreProvider";

export function TripOptionsForm() {
  const t = useTranslations("trip.booking");
  const carCount = useTripStore((s) => s.carCount);
  const scheduledAt = useTripStore((s) => s.scheduledAt);
  const confirm = useTripStore((s) => s.confirmOptions);
  const store = useTripStoreApi();
  const dialog = useTripStore((s) => s.picker);
  const setDialog = (picker: boolean) => store.setState({ picker });
  const [slots, setSlots] = useState<number[]>(arrivalSlots);
  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { carCount, scheduledAt },
    resolver: zodResolver(bookingSchema(t("invalid"))),
  });
  const count = useWatch({ control, name: "carCount" });
  const time = useWatch({ control, name: "scheduledAt" });
  const [draft, setDraft] = useState(time);
  function selectTime(value: number | null) {
    setValue("scheduledAt", value, { shouldValidate: true });
    store.setState({ scheduledAt: value });
  }
  const row =
    "flex flex-wrap items-center justify-between gap-theme-sm rounded-theme-md border bg-muted/40 p-theme-sm";
  return (
    <form
      className="flex min-h-full flex-col gap-theme-sm"
      onSubmit={handleSubmit((v) => confirm(v.carCount, v.scheduledAt))}
    >
      <h2 className="typography-body-md/Medium">{t("title")}</h2>
      <div className={row}>
        <div>
          <p className="flex items-center gap-2">
            <CarFront size={17} />
            {t("carCount")}
          </p>
          <small>
            ظرفیت کل: <SlidingNumber value={count * services.economy.seats} />{" "}
            نفر
          </small>
        </div>
        <div className="[&_.rct-btn]:w-8 [&_.rct-num]:px-2 [&_.rct-num]:text-base!">
          <RollingCounter
            label="تعداد خودرو"
            more="افزودن خودرو"
            less="کم کردن خودرو"
            start={carCount}
            onChange={(v) => {
              setValue("carCount", v);
              store.setState({ carCount: v });
            }}
          />
        </div>
      </div>
      <div className={row}>
        <div>
          <p className="flex items-center gap-2">
            <Clock3 size={17} />
            {t("arrival")}
          </p>
          <small>{time ? arrivalTime(time) : t("default")}</small>
        </div>
        <Sheet
          open={dialog}
          onOpenChange={(open) => {
            if (open) {
              const available = arrivalSlots();
              setSlots(available);
              setDraft(time !== null && available.includes(time) ? time : null);
            }
            setDialog(open);
          }}
        >
          <SheetTrigger
            render={
              <Button
                className="rounded-theme-md!"
                type="button"
                variant="outlined"
                color="neutral"
                size="sm"
              />
            }
          >
            {time ? t("editTime") : t("choose")}
          </SheetTrigger>
          <SheetContent
            dir="rtl"
            side="bottom"
            showCloseButton={false}
            className="mx-auto max-w-xl gap-theme-sm rounded-t-theme-2xl p-theme-md pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            <header className="flex items-center justify-between">
              <SheetTitle>{t(time ? "editTime" : "choose")}</SheetTitle>
              <SheetClose
                aria-label={t("close")}
                render={
                  <Button type="button" variant="ghost" size="sm" isIconOnly />
                }
              >
                <X />
              </SheetClose>
            </header>
            <SheetDescription>
              {t(slots.length ? "explain" : "noSlots")}
            </SheetDescription>
            <div className="grid grid-cols-2 gap-2">
              <TripButton
                type="button"
                aria-pressed={draft === null}
                variant={draft === null ? "contained" : "outlined"}
                onClick={() => setDraft(null)}
              >
                <Timer /> اولین زمان
              </TripButton>
              <TripButton
                disabled={!slots.length}
                type="button"
                aria-pressed={draft !== null}
                variant={draft !== null ? "contained" : "outlined"}
                onClick={() => setDraft(draft ?? slots[0])}
              >
                <CalendarClock /> زمان دلخواه
              </TripButton>
            </div>
            <div className="rounded-theme-xl bg-muted/50 p-theme-md text-center">
              <p className="typography-body-xs text-muted-foreground">
                {draft === null ? "پس از ثبت درخواست" : "امروز، به وقت چابهار"}
              </p>
              <output
                className="my-3 block text-4xl font-medium tabular-nums"
                dir="ltr"
              >
                {draft === null ? "۴۵ دقیقه" : arrivalTime(draft)}
              </output>
              {draft !== null && slots.length > 0 && (
                <div dir="ltr">
                  <div className="flex items-center gap-3">
                    <AdaptiveSlider
                      label="زمان رسیدن خودرو"
                      step={1}
                      valueText={arrivalTime(draft)}
                      min={0}
                      max={slots.length - 1}
                      value={Math.max(0, slots.indexOf(draft))}
                      onChange={(index) => setDraft(slots[index])}
                    />
                  </div>
                  <div className="flex justify-between px-1 typography-body-xs text-muted-foreground">
                    <span>{arrivalTime(slots[0])}</span>
                    <span>{arrivalTime(slots[slots.length - 1])}</span>
                  </div>
                </div>
              )}
            </div>
            <TripButton
              type="button"
              onClick={() => {
                const available = arrivalSlots();
                if (draft !== null && !available.includes(draft)) {
                  setSlots(available);
                  setDraft(available[0] ?? null);
                  return;
                }
                selectTime(draft);
                setDialog(false);
              }}
            >
              تأیید زمان
            </TripButton>
          </SheetContent>
        </Sheet>
      </div>
      {errors.scheduledAt && <p role="alert">{errors.scheduledAt.message}</p>}
      <TripActions>
        <TripButton type="submit">{t("review")}</TripButton>
      </TripActions>
    </form>
  );
}
