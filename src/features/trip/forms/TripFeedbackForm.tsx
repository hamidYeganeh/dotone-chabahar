"use client";

import { ToggleGroup, ToggleGroupItem } from "@kit/ToggleGroup";
import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { Badge } from "@kit/Badge";
import { Button } from "@kit/Button";
import { RollingCounter } from "@kit/RollingCounter";
import { Separator } from "@kit/Separator";
import { Textarea } from "@kit/Textarea";
import { Star } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { useState, useEffect, useRef } from "react";
import { DriverAvatar } from "../components/DriverDetails";
import { useTripStore, useTripStoreApi } from "../store/TripStoreProvider";

import { reviewMockRide } from "../data/mock-rides";
import { groups } from "../data/feedback";
const tipStep = 10000;
const maxTip = 1000000;

export function TripFeedbackForm() {
  const ride = useTripStore((state) => state.submitted);
  const router = useRouter();
  const reduce = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const store = useTripStoreApi();
  const saved = store.getState().feedback;
  const { control, subscribe, setValue, handleSubmit } = useForm({
    defaultValues:
      saved && saved.rideId === ride?.id
        ? saved
        : {
            rideId: ride?.id ?? "",
            tab: "strengths" as keyof typeof groups,
            rating: 0,
            strengths: [] as string[],
            weaknesses: [] as string[],
            comment: "",
            tip: 0,
          },
  });
  const tab = useWatch({ control, name: "tab" }),
    rating = useWatch({ control, name: "rating" }),
    tip = useWatch({ control, name: "tip" }),
    comment = useWatch({ control, name: "comment" });
  const selected = {
    strengths: useWatch({ control, name: "strengths" }),
    weaknesses: useWatch({ control, name: "weaknesses" }),
  };
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    heading.current?.focus();
    return subscribe({
      formState: { values: true },
      callback: ({ values }) => store.setState({ feedback: values }),
    });
  }, [subscribe, store]);

  function closeReview() {
    router.replace("/", { transitionTypes: ["push", "nav-back"] });
  }

  async function submit() {
    if (!ride || !rating || saving) return;
    setSaving(true);
    setError("");
    try {
      reviewMockRide(ride.id, {
        rating,
        ...selected,
        comment,
        suggestedTip: tab === "strengths" ? tip : 0,
      });
      closeReview();
    } catch {
      setError("ثبت بازخورد انجام نشد. دوباره تلاش کنید.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="mx-auto flex h-full min-h-0 w-full max-w-[28rem] flex-col text-center"
    >
      <div className="flex min-h-0 flex-1 flex-col gap-theme-sm overflow-y-auto overscroll-contain px-1 pb-theme-md">
        <header>
          <h2
            ref={heading}
            tabIndex={-1}
            className="py-theme-xs typography-body-sm/Medium"
          >
            سفر شما با موفقیت به پایان رسید
          </h2>
        </header>
        <Separator />
        {ride?.driver && (
          <div className="flex items-center justify-center gap-theme-sm py-theme-xs text-start">
            <div className="relative">
              <DriverAvatar src={ride.driver.avatarUrl} compact />
              {ride.driver.rating !== undefined && (
                <Badge
                  variant="outline"
                  aria-label="امتیاز راننده"
                  className="absolute -bottom-1 left-1/2 h-4 -translate-x-1/2 rounded-sm! border-border bg-card px-1 text-[9px] text-foreground shadow-level-1"
                >
                  {ride.driver.rating.toLocaleString("fa-IR")}
                  <Star
                    aria-hidden
                    className="fill-yellow-400 text-yellow-400"
                  />
                </Badge>
              )}
            </div>
            <div>
              <p className="typography-body-sm/Medium">{ride.driver.name}</p>
              {(ride.driver.code || ride.driver.isDemo) && (
                <p className="typography-body-xs text-muted-foreground">
                  {ride.driver.code ? (
                    <>
                      کد راننده: <bdi>{ride.driver.code}</bdi>
                    </>
                  ) : (
                    "برنامه نویس"
                  )}
                </p>
              )}
            </div>
          </div>
        )}
        <fieldset className="flex flex-col items-center gap-theme-xs">
          <legend className="mx-auto typography-body-md/Medium">
            امتیازدهی و ثبت بازخورد
          </legend>
          <ToggleGroup
            dir="ltr"
            spacing={0}
            aria-label="امتیاز سفر"
            value={rating ? [String(rating)] : []}
            onValueChange={([value]) => {
              if (value) setValue("rating", Number(value));
            }}
            className="grid w-full max-w-[19rem] grid-cols-5 gap-1"
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <ToggleGroupItem
                key={value}
                value={String(value)}
                aria-label={value.toLocaleString("fa-IR") + " ستاره"}
                className="h-14 min-w-0 rounded-theme-lg px-0 data-pressed:bg-transparent"
              >
                <Star
                  aria-hidden
                  className={
                    value <= rating
                      ? "size-8 fill-amber-400 text-amber-500 motion-safe:transition-colors"
                      : "size-8 fill-transparent text-muted-foreground/65 motion-safe:transition-colors"
                  }
                />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </fieldset>
        <div className="flex flex-col items-center gap-3">
          <ToggleGroup
            aria-label="نوع بازخورد"
            value={[tab]}
            onValueChange={([value]) => {
              if (value) setValue("tab", value as keyof typeof groups);
            }}
            className="relative grid h-10 w-60 grid-cols-2 rounded-lg bg-muted/55 p-1"
          >
            <ToggleGroupItem
              value="strengths"
              className="relative rounded-md bg-transparent typography-body-sm/Medium text-muted-foreground focus-visible:underline data-pressed:bg-card data-pressed:text-foreground data-pressed:shadow-level-1"
            >
              نقاط قوت
            </ToggleGroupItem>
            <ToggleGroupItem
              value="weaknesses"
              className="relative rounded-md bg-transparent typography-body-sm/Medium text-muted-foreground focus-visible:underline data-pressed:bg-card data-pressed:text-foreground data-pressed:shadow-level-1"
            >
              نقاط ضعف
            </ToggleGroupItem>
          </ToggleGroup>
          <motion.div
            key={tab}
            initial={reduce ? false : "hidden"}
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: reduce ? 0 : 0.045 } },
            }}
            className="mx-auto grid w-full max-w-[23rem] grid-cols-6 gap-1.5"
          >
            {groups[tab].map((tag, index) => {
              const active = selected[tab].includes(tag);
              return (
                <motion.div
                  key={tag}
                  variants={{
                    hidden: { opacity: 0, y: 5 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: reduce ? 0 : 0.17 }}
                  className="col-span-2 data-last-pair:col-start-2"
                  data-last-pair={index === 6 || undefined}
                >
                  <Button
                    type="button"
                    variant="outlined"
                    size="sm"
                    shape="rounded"
                    color="neutral"
                    aria-pressed={active}
                    className={
                      tab === "strengths"
                        ? "h-8 w-full rounded-md! border-border! bg-muted/40 px-1 text-[11px] aria-pressed:border-emerald-500/30! aria-pressed:bg-emerald-500/10 aria-pressed:text-emerald-700"
                        : "h-8 w-full rounded-md! border-border! bg-muted/40 px-1 text-[11px] aria-pressed:border-red-500/30! aria-pressed:bg-red-500/10 aria-pressed:text-red-700"
                    }
                    onClick={() =>
                      setValue(
                        tab,
                        active
                          ? selected[tab].filter((item) => item !== tag)
                          : [...selected[tab], tag],
                      )
                    }
                  >
                    {tag}
                  </Button>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
        <Textarea
          aria-label="بازخورد"
          placeholder="بازخورد خود را بنویسید"
          value={comment}
          maxLength={1000}
          onChange={(event) => setValue("comment", event.target.value)}
          className="min-h-24 resize-none rounded-lg! border-border! bg-muted/40 p-3"
        />
        {tab === "strengths" && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <RollingCounter
              start={tip}
              min={0}
              step={tipStep}
              max={maxTip}
              onChange={(value) => setValue("tip", value)}
              label="انعام پیشنهادی به تومان"
              more="افزایش انعام پیشنهادی"
              less="کاهش انعام پیشنهادی"
            />
            <span className="typography-body-xs text-muted-foreground">
              تومان
            </span>
          </div>
        )}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-theme-xs border-t bg-card px-1 pt-theme-sm">
        <Button
          type="button"
          variant="outlined"
          color="neutral"
          shape="rounded"
          onClick={closeReview}
          disabled={saving}
        >
          بستن
        </Button>
        <Button
          type="submit"
          shape="rounded"
          className="min-w-0 flex-1"
          isPending={saving}
          disabled={!rating}
        >
          ثبت بازخورد
        </Button>
      </div>
    </form>
  );
}
