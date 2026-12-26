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
  const [period, setPeriod] = useState<"week" | "twoWeeks" | "month">("week");
  const [slug, setSlug] = useState("");
  const [packageIndex, setPackageIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const models = mode === "rent" ? rentBikes : buyoutBikes;
  const bike = models.find((model) => model.slug === slug) ?? models[0];
  const buyout = bike.buyout;
  const packages = bikePackages(bike, mode);
  const selected = packages[packageIndex];
  const rentPkg = mode === "rent" && bike.rent.weeklyPackages ? bike.rent.weeklyPackages[packageIndex] : undefined;
  const price = mode === "rent" && rentPkg ? rentPkg[period] : selected?.week;
  const photo = bike.photos.find((item) => item.alt.includes("вид сбоку")) ?? bike.photos[0];

  function selectModel(nextSlug: string, nextMode = mode) {
    const nextModels = nextMode === "rent" ? rentBikes : buyoutBikes;
    const nextBike = nextModels.find((m) => m.slug === nextSlug) ?? nextModels[0];
    const nextPackages = bikePackages(nextBike, nextMode);
    const currentLabel = selected?.batteryLabel;
    const matchingIndex = currentLabel ? nextPackages.findIndex((p) => p.batteryLabel === currentLabel) : -1;
    setSlug(nextSlug);
    setPackageIndex(matchingIndex >= 0 ? matchingIndex : 0);
  }

  const term = mode === "buyout" && buyout
    ? `× ${buyout.weeks} недель`
    : period === "twoWeeks" ? "за 14 дней" : period === "month" ? "за 30 дней" : "за 7 дней";
  const periodSuffix = period === "twoWeeks" ? "/14 дн." : period === "month" ? "/30 дн." : "/нед.";

  useEffect(() => {
    function selectFromCatalog() {
      const model = bikes.find(item => location.hash === "#bike-" + item.slug);
      if (!model) return;
      setMode(model.rent.offered ? "rent" : "buyout");
      setSlug(model.slug);
      setPackageIndex(0);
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
    return packages.map((option, index) => {
      const optPrice = mode === "rent" && bike.rent.weeklyPackages ? bike.rent.weeklyPackages[index]?.[period] : option.week;
      return (
        <Button variant="flat" key={option.batteryLabel} className={choice} aria-pressed={packageIndex === index}
          onClick={() => setPackageIndex(index)}><span>{option.batteryLabel}</span>{optPrice != null && (
            <span className="text-xs font-bold opacity-80">{formatPrice(optPrice)}{mode === "buyout" ? ` ${term}` : periodSuffix}</span>
          )}</Button>
      );
    });
  }

  return (
    <div id="price-calculator" className="grid overflow-hidden rounded-3xl border border-amber/40 bg-[#39261e]/95 shadow-2xl lg:grid-cols-2">
      <Image {...{ src: photo.src, alt: photo.alt, width: photo.width, height: photo.height }}
        sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] size-full max-h-[38rem] object-cover" />
      <div className="flex min-w-0 flex-col gap-4 bg-gradient-to-br from-[#40291e] to-[#60351f] p-4 sm:p-6 lg:justify-center lg:gap-6 lg:p-9">
        <div role="group" aria-label="Услуга" className="calc-modes grid grid-cols-2 gap-1 rounded-2xl border border-amber/30 bg-graphite-950/30 p-1">
          {(["rent", "buyout"] as const).map((option) => (
            <Button variant="flat" key={option} className={choice} aria-pressed={mode === option} onClick={() => {
              const nextSlug = (option === "rent" ? bike.rent.offered : bike.buyout) ? bike.slug : "";
              setMode(option);
              selectModel(nextSlug, option);
            }}>{option === "rent" ? "Аренда" : "Выкуп"}</Button>
          ))}
        </div>
        <div role="group" aria-label="Модель" className="grid gap-2 min-[400px]:grid-cols-2">
          {models.map((model) => (
            <Button variant="flat" key={model.slug} className={choice} aria-pressed={bike.slug === model.slug} onClick={() => {
              selectModel(model.slug);
            }}>{model.name}</Button>
          ))}
        </div>
        {mode === "rent" && (
          <div role="group" aria-label="Срок аренды" className="grid grid-cols-3 gap-2">
            {([
              ["week", "7 дней"],
              ["twoWeeks", "14 дней"],
              ["month", "30 дней"],
            ] as const).map(([key, label]) => (
              <Button variant="flat" key={key} className="calc-choice min-h-11 w-full px-2 py-2 text-xs font-extrabold sm:text-sm"
                aria-pressed={period === key} onClick={() => setPeriod(key)}>
                {label}
              </Button>
            ))}
          </div>
        )}
        <div role="group" aria-label="Аккумулятор" className="grid gap-2 sm:grid-cols-2">{batteryOptions()}</div>
        {mode === "rent" && rentPkg && (
          <p className="text-sm font-semibold text-amber sm:text-base">
            После 1-й недели можно оплачивать по дням — от 750 ₽/день ({rentPkg.batteryLabel}: {formatPrice(rentPkg.day)}/день)
          </p>
        )}
        <div className="grid items-center gap-4 sm:max-lg:grid-cols-2 xl:grid-cols-2">
          <div aria-live="polite">
            <strong className="nums block text-[clamp(2.75rem,4.3vw,4rem)] leading-none font-black tracking-tight text-amber">
              {price == null ? "Уточнить цену" : formatPrice(price)}
            </strong>
            {price != null && <span className="mt-2 block text-xl font-bold text-amber">{term}</span>}
          </div>
          <Button variant="flat" size="lg" className="calc-book min-h-22 w-full rounded-2xl px-4 text-lg font-extrabold sm:min-h-27"
            onClick={() => dialog.current?.showModal()}>Забронировать <span aria-hidden="true">→</span></Button>
        </div>
      </div>
      <BookingDialog dialogRef={dialog} bike={bike} photo={photo} mode={mode}
        batteryLabel={selected?.batteryLabel ?? ""} weekly={price} term={term} />
    </div>
  );
}
