import { Button } from "@kit/Button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useTripStore } from "../../store/TripStoreProvider";

export function TripMapControls() {
  const step = useTripStore((state) => state.step);
  const submitted = useTripStore((state) => state.submitted);
  const busy = useTripStore((state) => state.busy);
  const back = useTripStore((state) => state.back);
  return (
    <div className="pointer-events-none absolute inset-x-theme-md top-theme-md flex items-start justify-end">
      {step !== "pickup" && !submitted ? (
        <Button
          aria-label="مرحله قبل"
          color="neutral"
          isIconOnly
          className="pointer-events-auto"
          disabled={busy}
          onClick={back}
        >
          <ArrowLeft />
        </Button>
      ) : (
        <Link
          href="/"
          transitionTypes={["push", "nav-back"]}
          aria-label="بازگشت به خانه"
          className="pointer-events-auto rounded-theme-lg bg-card p-theme-xs"
        >
          <ArrowLeft />
        </Link>
      )}
    </div>
  );
}
