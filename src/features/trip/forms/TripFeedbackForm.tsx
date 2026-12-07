"use client";

import { Toggle } from "@animate-ui/react/primitives/base-ui/toggle";
import { ToggleGroup } from "@animate-ui/react/primitives/base-ui/toggle-group";
import { Effects } from "@animate-ui/react/primitives/effects/effect";
import { transition, useTempoTransition } from "@animate-ui/react/utils/motion";
import { useRouter } from "next/navigation";
import { Badge } from "@kit/Badge";
import { Button } from "@kit/Button";
import { Input } from "@kit/Input";
import { Separator } from "@kit/Separator";
import { Textarea } from "@kit/Textarea";
import { Minus, Plus, Star } from "lucide-react";
import { useState } from "react";
import { DriverAvatar } from "../components/DriverDetails";
import { useTripStore } from "../store/TripStoreProvider";

const groups = {
  strengths: [
    "خوش‌برخورد",
    "رانندگی ایمن",
    "خوش‌اخلاق",
    "خوش‌قول",
    "رانندگی حرفه‌ای",
    "مسیر مناسب",
    "خودروی تمیز",
    "تهویه مناسب",
  ],
  weaknesses: [
    "تأخیر در رسیدن",
    "رانندگی نامطمئن",
    "برخورد نامناسب",
    "نظافت ضعیف",
    "خودروی نامناسب",
    "مسیر نامناسب",
    "تهویه نامناسب",
    "مشکل در ارتباط",
  ],
};
const tipStep = 10000;
const maxTip = 1000000;

export function TripFeedbackForm() {
  const ride = useTripStore((state) => state.submitted);
  const router = useRouter();
  const badgeTransition = useTempoTransition(transition.fade);
  const [tab, setTab] = useState<keyof typeof groups>("strengths");
  const [rating, setRating] = useState(0);
  const [selected, setSelected] = useState({
    strengths: [] as string[],
    weaknesses: [] as string[],
  });
  const [comment, setComment] = useState("");
  const [tip, setTip] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!ride || !rating || saving) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch(
        "/api/trips?hotel=" + encodeURIComponent(ride.hotel),
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            rating,
            ...selected,
            comment,
            suggestedTip: tab === "strengths" ? tip : 0,
          }),
        },
      );
      if (!response.ok) throw new Error();
      router.replace("/", { transitionTypes: ["push", "nav-back"] });
    } catch {
      setError("ثبت بازخورد انجام نشد. دوباره تلاش کنید.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={submit}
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
                  "راننده نمایشی"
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
                onChange={() => setRating(value)}
              />
              <Star
                aria-hidden
                className={
                  value <= rating
                    ? "size-5 fill-yellow-400 text-yellow-400"
                    : "size-5 fill-muted text-muted"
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
            if (value) setTab(value);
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
        <div className="mx-auto grid w-full max-w-[23rem] grid-cols-6 gap-1.5">
          <Effects
            key={tab}
            asChild
            fade
            holdDelay={18}
            transition={badgeTransition}
          >
            {groups[tab].map((tag, index) => {
              const active = selected[tab].includes(tag);
              return (
                <Button
                  key={tag}
                  type="button"
                  variant="outlined"
                  size="sm"
                  shape="rounded"
                  color="neutral"
                  data-last-pair={index === 6 || undefined}
                  aria-pressed={active}
                  className={
                    tab === "strengths"
                      ? "col-span-2 h-8 rounded-md! border-border! bg-muted/40 px-1 text-[11px] aria-pressed:border-emerald-500/30! aria-pressed:bg-emerald-500/10 aria-pressed:text-emerald-700 data-last-pair:col-start-2"
                      : "col-span-2 h-8 rounded-md! border-border! bg-muted/40 px-1 text-[11px] aria-pressed:border-red-500/30! aria-pressed:bg-red-500/10 aria-pressed:text-red-700 data-last-pair:col-start-2"
                  }
                  onClick={() =>
                    setSelected((previous) => ({
                      ...previous,
                      [tab]: active
                        ? previous[tab].filter((item) => item !== tag)
                        : [...previous[tab], tag],
                    }))
                  }
                >
                  {tag}
                </Button>
              );
            })}
          </Effects>
        </div>
      </div>
      <Textarea
        aria-label="بازخورد"
        placeholder="بازخورد خود را بنویسید"
        value={comment}
        maxLength={1000}
        onChange={(event) => setComment(event.target.value)}
        className="min-h-24 resize-none rounded-lg! border-border! bg-muted/40 p-3"
      />
      {tab === "strengths" && (
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outlined"
            isIconOnly
            shape="rounded"
            size="sm"
            color="neutral"
            aria-label="افزایش انعام پیشنهادی"
            disabled={tip >= maxTip}
            onClick={() => setTip((value) => Math.min(maxTip, value + tipStep))}
            className="h-10 rounded-lg! border-border! bg-muted/40"
          >
            <Plus />
          </Button>
          <Input
            aria-label="انعام پیشنهادی به تومان"
            readOnly
            value={tip ? tip.toLocaleString("fa-IR") + " تومان" : ""}
            className="h-10 min-w-0 flex-1 rounded-lg! border-border! bg-muted/40 text-center"
          />
          <Button
            type="button"
            variant="outlined"
            isIconOnly
            shape="rounded"
            size="sm"
            color="neutral"
            aria-label="کاهش انعام پیشنهادی"
            disabled={tip === 0}
            onClick={() => setTip((value) => Math.max(0, value - tipStep))}
            className="h-10 rounded-lg! border-border! bg-muted/40"
          >
            <Minus />
          </Button>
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
