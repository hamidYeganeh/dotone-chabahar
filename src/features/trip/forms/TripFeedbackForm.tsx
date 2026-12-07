"use client";

import { Toggle } from "@animate-ui/react/primitives/base-ui/toggle";
import { ToggleGroup } from "@animate-ui/react/primitives/base-ui/toggle-group";
import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { Badge } from "@kit/Badge";
import { Button } from "@kit/Button";
import { RollingCounter } from "@kit/RollingCounter";
import { Separator } from "@kit/Separator";
import { Textarea } from "@kit/Textarea";
import { Star } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { useState, useEffect } from "react";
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
    return subscribe({
      formState: { values: true },
      callback: ({ values }) => store.setState({ feedback: values }),
    });
  }, [subscribe, store]);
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
      store.persist.clearStorage();
      router.replace("/", { transitionTypes: ["push", "nav-back"] });
    } catch {
      setError("ثبت بازخورد انجام نشد. دوباره تلاش کنید.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="mx-auto flex min-h-full w-full max-w-[28rem] flex-col gap-3 pb-1 text-center"
    >
      <h2 className="py-2 typography-body-sm/Medium">
        سفر شما با موفقیت به پایان رسید
      </h2>
      <Separator />
      {ride?.driver && (
        <div className="flex items-center justify-center gap-2 py-1 text-start">
          <div className="relative">
            <DriverAvatar src={ride.driver.avatarUrl} compact />
            {ride.driver.rating !== undefined && (
              <Badge
                variant="outline"
                aria-label="امتیاز راننده"
                className="absolute -bottom-1 left-1/2 h-4 -translate-x-1/2 rounded-sm! border-border bg-card px-1 text-[9px] text-foreground shadow-level-1"
              >
                {ride.driver.rating.toLocaleString("fa-IR")}
                <Star aria-hidden className="fill-yellow-400 text-yellow-400" />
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
      <fieldset className="flex flex-col items-center gap-2">
        <legend className="mx-auto pb-2 typography-body-sm/Medium">
          امتیازدهی و ثبت بازخورد
        </legend>
        <div dir="ltr" className="flex">
          {[1, 2, 3, 4, 5].map((value) => (
            <label
              key={value}
              className="grid size-7 cursor-pointer place-items-center rounded has-[:focus-visible]:bg-muted"
            >
              <input
                className="sr-only"
                type="radio"
                name="rating"
                value={value}
                required
                aria-label={value.toLocaleString("fa-IR") + " ستاره"}
                checked={rating === value}
                onChange={() => setValue("rating", value)}
              />
              <Star
                aria-hidden
                className={
                  value <= rating
                    ? "size-5 fill-yellow-400 text-yellow-400 motion-safe:transition-[color,fill,scale] motion-safe:duration-200"
                    : "size-5 scale-90 fill-muted text-muted motion-safe:transition-[color,fill,scale] motion-safe:duration-200"
                }
              />
            </label>
          ))}
        </div>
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
          <Toggle
            value="strengths"
            className="relative rounded-md bg-transparent typography-body-sm/Medium text-muted-foreground focus-visible:underline data-pressed:bg-card data-pressed:text-foreground data-pressed:shadow-level-1"
          >
            نقاط قوت
          </Toggle>
          <Toggle
            value="weaknesses"
            className="relative rounded-md bg-transparent typography-body-sm/Medium text-muted-foreground focus-visible:underline data-pressed:bg-card data-pressed:text-foreground data-pressed:shadow-level-1"
          >
            نقاط ضعف
          </Toggle>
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
      <div className="mt-auto pt-3">
        <Button
          type="submit"
          shape="rounded"
          className="h-10 w-full rounded-lg!"
          isPending={saving}
          disabled={!rating}
        >
          ثبت بازخورد
        </Button>
      </div>
    </form>
  );
}
