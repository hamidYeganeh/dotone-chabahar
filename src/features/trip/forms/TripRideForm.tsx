import { Alert } from "@kit/Alert";
import { Button } from "@kit/Button";
import { Field, FieldGroup, FieldLabel } from "@kit/Field";
import { Input } from "@kit/Input";
import { ToggleGroup, ToggleGroupItem } from "@kit/ToggleGroup";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@kit/Accordion";
import { Users } from "lucide-react";
import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { useStore } from "zustand";
import type { TripStore } from "../store/trip-store";

const rides = [
  { id: "economy", price: 153000 },
  { id: "comfort", price: 195000 },
] as const;

export function TripRideForm({ store }: { store: TripStore }) {
  const t = useTranslations("trip.flow");
  const format = useFormatter();
  const ride = useStore(store, (state) => state.ride);
  const submitted = useStore(store, (state) => state.submitted);
  const pickup = useStore(store, (state) => state.pickup);
  const destination = useStore(store, (state) => state.destination);
  const { register, handleSubmit } = useForm<{
    discount: string;
  }>();

  return (
    <form
      className="flex min-h-0 flex-col gap-theme-sm"
      onSubmit={handleSubmit(store.getState().submit)}
    >
      <FieldGroup className="min-h-0 gap-theme-sm overflow-y-auto pt-theme-md">
        <Field>
          <FieldLabel className="sr-only">{t("ride")}</FieldLabel>
          <ToggleGroup
            orientation="vertical"
            aria-label={t("ride")}
            value={ride ? [ride] : []}
            variant="outline"
            className="w-full items-stretch"
            onValueChange={(value) => {
              const option = rides.find(({ id }) => value.includes(id));
              if (option) store.getState().selectRide(option.id);
            }}
          >
            {rides.map(({ id, price }) => (
              <ToggleGroupItem
                key={id}
                value={id}
                className="h-auto min-h-16 w-full justify-between gap-theme-sm rounded-theme-lg border-border bg-muted/50 px-theme-sm py-theme-xs aria-pressed:border-secondary aria-pressed:bg-secondary/10"
              >
                <Image src="/home/sedan.webp" alt="" width={82} height={35} />
                <span className="flex flex-1 flex-col items-start">
                  {t(id)}
                  <span className="flex items-center gap-theme-2xs text-xs text-muted-foreground">
                    <Users aria-hidden="true" />
                    {t("capacity")}
                  </span>
                </span>
                <span className="flex flex-col items-end">
                  {format.number(price)}
                  <span className="text-xs text-muted-foreground">
                    {t("currency")}
                  </span>
                </span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Field>
        <Accordion className="grid grid-cols-2 gap-theme-xs rounded-none border-x-0 border-b-0">
          <AccordionItem value="summary">
            <AccordionTrigger>{t("summary")}</AccordionTrigger>
            <AccordionContent>
              {pickup?.name} ← {destination?.name}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="discount">
            <AccordionTrigger>{t("discount")}</AccordionTrigger>
            <AccordionContent>
              <Field>
                <FieldLabel htmlFor="trip-discount">{t("discount")}</FieldLabel>
                <Input id="trip-discount" {...register("discount")} />
              </Field>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <p className="sr-only">{t("preview")}</p>
        {submitted && <Alert role="status">{t("submitted")}</Alert>}
      </FieldGroup>
      <Button
        type="submit"
        shape="rounded"
        className="w-full shrink-0"
        disabled={!ride || Boolean(submitted)}
      >
        {t("request")}
      </Button>
    </form>
  );
}
