"use client";

import { useRef } from "react";
import { Phone } from "lucide-react";
import { bikePackages, type Bike } from "@/data/bikes";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import { Button, ButtonLink } from "@/components/ui/button";
import { BookingDialog } from "./booking-dialog";

export function ModelBooking({ bike }: { bike: Bike }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const mode = bike.rent.offered ? "rent" : "buyout";
  const packages = bikePackages(bike, mode);
  const base = packages[0];
  const from = packages.length > 1;
  const weeks = bike.buyout?.weeks ?? 0;
  const weekly = base?.week;
  const total = weekly == null ? null : mode === "rent" ? weekly : weekly * weeks;
  const term = mode === "rent" ? "за 7 дней" : weekly == null ? "" : `${formatPrice(weekly)} × ${weeks} недель`;

  return <>
    <div className="rounded-2xl border border-copper/40 bg-copper/10 p-5">
      <p className="text-sm font-bold uppercase tracking-wider">{mode === "rent" ? "Аренда за неделю" : "Общая цена выкупа"}</p>
      <p className="nums mt-1 text-4xl font-black text-copper">{total == null ? "По запросу" : `${from ? "от " : ""}${formatPrice(total)}`}</p>
      {mode === "buyout" && <p className="mt-1 text-sm">{term}</p>}
    </div>
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-2 sm:gap-3">
      <Button className="calc-book model-book min-h-14 whitespace-normal px-2 text-center sm:px-4" onClick={() => dialog.current?.showModal()}>
        {mode === "rent" ? "Арендовать сейчас" : "Оформить выкуп"} <span aria-hidden="true">→</span>
      </Button>
      <ButtonLink variant="secondary" href={site.phoneHref} className="min-h-14 gap-1 px-2 hover:border-copper sm:px-4">
        <Phone aria-hidden size={16} className="hidden sm:block" />Позвонить
      </ButtonLink>
    </div>
    <BookingDialog dialogRef={dialog} bike={bike} mode={mode} batteryLabel={base?.batteryLabel ?? ""} total={total} term={term} />
  </>;
}
