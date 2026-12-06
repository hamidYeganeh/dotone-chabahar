"use client";

import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "@/components/kit/Accordion";
import { useTranslations } from "next-intl";

export const HomeView = () => {
  const t = useTranslations("home");
  return (
    <div className="mx-auto w-full max-w-xl py-8">
      <p>{t("title")}</p>

      <Accordion defaultValue={["item-1"]}>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
