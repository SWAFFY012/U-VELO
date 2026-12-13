"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { bikes, buyoutBikes, rentBikes, bikePackages } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { BookingDialog } from "@/components/services/booking-dialog";

const choice = "calc-choice flex-col !gap-0.5 min-h-14 w-full whitespace-normal px-2 py-2 text-sm font-extrabold sm:text-base";


export function BikeCalculator() {
  const [mode, setMode] = useState<"rent" | "buyout">("rent");
  const [slug, setSlug] = useState("");
  const [packageIndex, setPackageIndex] = useState(0);
  const [period, setPeriod] = useState("week");
  const dialog = useRef<HTMLDialogElement>(null);
  const models = mode === "rent" ? rentBikes : buyoutBikes;
  const bike = models.find((model) => model.slug === slug) ?? models[0];
  const buyout = bike.buyout;
  const packages = bikePackages(bike, mode);
  const selected = packages[packageIndex];
  const periods = [
    { id: "day", label: "1 день", price: bike.rent.day },
    { id: "week", label: "7 дней", price: selected?.week },
    { id: "month", label: "30 дней", price: bike.rent.month },
  ].filter((option) => option.price != null);
  const price = mode === "buyout" ? selected?.week : periods.find((option) => option.id === period)?.price;
  const photo = bike.photos.find((item) => item.alt.includes("вид сбоку")) ?? bike.photos[0];

  function resetOptions() {
    setPackageIndex(0);
    setPeriod("week");
  }

  const total = mode === "buyout" && buyout && price != null ? price * buyout.weeks : price;
  const term = mode === "buyout" && buyout && price != null ? `${formatPrice(price)} × ${buyout.weeks} недель` : `за ${periods.find(option => option.id === period)?.label}`;

  useEffect(() => {
    function selectFromCatalog() {
      const model = bikes.find(item => location.hash === "#bike-" + item.slug);
      if (!model) return;
      setMode(model.rent.offered ? "rent" : "buyout");
      setSlug(model.slug);
      resetOptions();
      requestAnimationFrame(() => document.getElementById("price-calculator")?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      }));
    }
    const frame = requestAnimationFrame(selectFromCatalog);
    window.addEventListener("hashchange", selectFromCatalog);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", selectFromCatalog);
    };
  }, []);

  function batteryOptions() {
    return packages.map((option, index) => (
      <Button variant="flat" key={option.batteryLabel} className={choice} aria-pressed={packageIndex === index}
        onClick={() => setPackageIndex(index)}><span>{option.batteryLabel}</span>{option.week != null && (
          <span className="text-xs font-bold opacity-80">{formatPrice(option.week)}/нед.</span>
        )}</Button>
    ));
  }

  return (
    <div id="price-calculator" className="grid overflow-hidden rounded-3xl border border-amber/40 bg-[#39261e]/95 shadow-2xl lg:grid-cols-2">
      <Image {...{ src: photo.src, alt: photo.alt, width: photo.width, height: photo.height }}
        sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] size-full max-h-[38rem] object-cover" />
      <div className="flex min-w-0 flex-col gap-4 bg-gradient-to-br from-[#40291e] to-[#60351f] p-4 sm:p-6 lg:justify-center lg:gap-6 lg:p-9">
        <div role="group" aria-label="Услуга" className="calc-modes grid grid-cols-2 gap-1 rounded-2xl border border-amber/30 bg-graphite-950/30 p-1">
          {(["rent", "buyout"] as const).map((option) => (
            <Button variant="flat" key={option} className={choice} aria-pressed={mode === option} onClick={() => {
              setMode(option);
              if (!(option === "rent" ? bike.rent.offered : bike.buyout)) setSlug("");
              resetOptions();
            }}>{option === "rent" ? "Аренда" : "Выкуп"}</Button>
          ))}
        </div>
        <div role="group" aria-label="Модель" className="grid gap-2 min-[400px]:grid-cols-3">
          {models.map((model) => (
            <Button variant="flat" key={model.slug} className={choice} aria-pressed={bike.slug === model.slug} onClick={() => {
              setSlug(model.slug);
              resetOptions();
            }}>{model.name}</Button>
          ))}
        </div>
        <div role="group" aria-label="Аккумулятор" className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col">{batteryOptions()}</div>
        {mode === "rent" && periods.length > 1 && (
          <div role="group" aria-label="Срок аренды" className="grid grid-cols-3 gap-2">
            {periods.map((option) => (
              <Button variant="flat" key={option.id} className={choice} aria-pressed={period === option.id}
                onClick={() => setPeriod(option.id)}>{option.label}</Button>
            ))}
          </div>
        )}
        <div className="grid items-center gap-4 sm:max-lg:grid-cols-2 xl:grid-cols-2">
          <div aria-live="polite">
            {mode === "buyout" && <p className="mb-2 text-sm font-bold">Общая цена выкупа</p>}
            <strong className="nums block text-[clamp(2.75rem,4.3vw,4rem)] leading-none font-black tracking-tight text-amber">
              {total == null ? "Уточнить цену" : formatPrice(total)}
            </strong>
            {price != null && <span className="mt-2 block text-base font-semibold">{term}</span>}
          </div>
          <Button variant="flat" size="lg" className="calc-book min-h-22 w-full rounded-2xl px-4 text-lg font-extrabold sm:min-h-27"
            onClick={() => dialog.current?.showModal()}>Забронировать <span aria-hidden="true">→</span></Button>
        </div>
      </div>
      <BookingDialog dialogRef={dialog} bike={bike} photo={photo} mode={mode}
        batteryLabel={selected?.batteryLabel ?? ""} total={total} term={term} />
    </div>
  );
}
