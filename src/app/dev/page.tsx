import { FormExamples } from "./components/FormExamples";
import { ChoiceExamples } from "./components/ChoiceExamples";
import { SurfaceExamples } from "./components/SurfaceExamples";
import { FeedbackExamples } from "./components/FeedbackExamples";
import { DirectionProvider } from "@kit/Direction";
import { notFound } from "next/navigation";

export default function DevPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <DirectionProvider direction="rtl">
      <main className="grid gap-theme-xl px-theme-lg py-theme-xl">
        <header>
          <h1 className="typography-heading-h3">کتابخانه رابط کاربری</h1>
        </header>
        <section className="grid gap-theme-md">
          <h2 className="typography-heading-h5">فیلدهای فرم</h2>
          <FormExamples />
        </section>
        <section className="grid gap-theme-md">
          <h2 className="typography-heading-h5">انتخاب و پیمایش</h2>
          <ChoiceExamples />
        </section>
        <section className="grid gap-theme-md">
          <h2 className="typography-heading-h5">کارت و محتوا</h2>
          <SurfaceExamples />
        </section>
        <section className="grid gap-theme-md">
          <h2 className="typography-heading-h5">پیام و بازخورد</h2>
          <FeedbackExamples />
        </section>
      </main>
    </DirectionProvider>
  );
}
