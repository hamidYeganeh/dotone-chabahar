import { Button } from "@kit/Button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTripStore } from "../../store/TripStoreProvider";

export function TripMapControls() {
  const router = useRouter();
  const step = useTripStore((state) => state.step);
  const submitted = useTripStore((state) => state.submitted);
  const busy = useTripStore((state) => state.busy);
  const back = useTripStore((state) => state.back);
  const hasPreviousStep = step !== "pickup" && !submitted;
  return (
    <div className="pointer-events-none absolute inset-x-theme-md top-theme-md z-20 flex items-start justify-end">
      <Button
        type="button"
        aria-label={hasPreviousStep ? "مرحله قبل" : "بازگشت به خانه"}
        color="neutral"
        isIconOnly
        className="pointer-events-auto"
        disabled={hasPreviousStep && busy}
        onClick={() => {
          if (hasPreviousStep) back();
          else router.push("/", { transitionTypes: ["nav-back"] });
        }}
      >
        <ArrowLeft />
      </Button>
    </div>
  );
}
