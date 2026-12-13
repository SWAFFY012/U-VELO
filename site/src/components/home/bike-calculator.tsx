"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { buyoutBikes, rentBikes } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { Button, ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

const choice = "calc-choice flex-col !gap-0.5 min-h-14 w-full whitespace-normal px-2 py-2 text-sm font-extrabold sm:text-base";
const contact = "min-h-11 px-3";


export function BikeCalculator() {
  const [mode, setMode] = useState<"rent" | "buyout">("rent");
  const [slug, setSlug] = useState("");
  const [packageIndex, setPackageIndex] = useState(0);
  const [period, setPeriod] = useState("week");
  const dialog = useRef<HTMLDialogElement>(null);
  const models = mode === "rent" ? rentBikes : buyoutBikes;
  const bike = models.find((model) => model.slug === slug) ?? models[0];
  const buyout = bike.buyout;
  const packages = mode === "rent"
    ? bike.rent.weeklyPackages ?? [{ batteryLabel: `1 АКБ · ${bike.specs.voltage} В / ${bike.specs.batteryAh} А·ч`, week: bike.rent.week }]
    : buyout ? [{ batteryLabel: buyout.batteryLabel ?? "Без аккумулятора", week: buyout.week }, ...bike.additionalBuyouts ?? []] : [];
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

  function batteryOptions() {
    return packages.map((option, index) => (
      <Button variant="secondary" key={option.batteryLabel} className={choice} aria-pressed={packageIndex === index}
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
            <Button variant="secondary" key={option} className={choice} aria-pressed={mode === option} onClick={() => {
              setMode(option);
              if (!(option === "rent" ? bike.rent.offered : bike.buyout)) setSlug("");
              resetOptions();
            }}>{option === "rent" ? "Аренда" : "Выкуп"}</Button>
          ))}
        </div>
        <div role="group" aria-label="Модель" className="grid grid-cols-3 gap-2">
          {models.map((model) => (
            <Button variant="secondary" key={model.slug} className={choice} aria-pressed={bike.slug === model.slug} onClick={() => {
              setSlug(model.slug);
              resetOptions();
            }}>{model.name}</Button>
          ))}
        </div>
        <div role="group" aria-label="Аккумулятор" className="flex gap-2">{batteryOptions()}</div>
        {mode === "rent" && periods.length > 1 && (
          <div role="group" aria-label="Срок аренды" className="grid grid-cols-3 gap-2">
            {periods.map((option) => (
              <Button variant="secondary" key={option.id} className={choice} aria-pressed={period === option.id}
                onClick={() => setPeriod(option.id)}>{option.label}</Button>
            ))}
          </div>
        )}
        <div className="grid items-center gap-4 min-[560px]:grid-cols-[1fr_auto]">
        <div aria-live="polite">
          <strong className="block text-4xl leading-tight text-amber">{price == null ? "Уточнить цену" : formatPrice(price)}</strong>
          {price != null && <span className="text-sm">{mode === "buyout" ? `в неделю · ${buyout?.weeks} недель` : `за ${periods.find((option) => option.id === period)?.label}`}</span>}
        </div>
        <Button size="lg" className="calc-book min-h-16 rounded-2xl px-5 font-extrabold"
          onClick={() => dialog.current?.showModal()}>Забронировать <span aria-hidden="true">→</span></Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink variant="secondary" className={contact} href={site.phoneHref}>{site.phone}</ButtonLink>
          <ButtonLink variant="secondary" className={contact} href={site.telegram}>Telegram</ButtonLink>
          <ButtonLink variant="secondary" className={contact} href={site.whatsapp}>WhatsApp</ButtonLink>
        </div>
      </div>
      <dialog ref={dialog} className="fixed inset-0 m-auto max-h-[85dvh] w-[min(62rem,calc(100%-1.5rem))] rounded-3xl border border-copper/50 bg-[#432b1f] p-6 text-chalk backdrop:bg-black/75 backdrop:backdrop-blur-sm motion-safe:open:animate-[catalog-in_.24s_ease-out]" aria-labelledby="booking-title">
        <form method="dialog" className="mb-3 text-right"><Button variant="secondary" type="submit" className={contact}>Закрыть</Button></form>
        <h2 id="booking-title" className="mb-4 text-lg font-bold">Бронь байка</h2>
        <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-7">
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
            sizes="(min-width: 768px) 480px, 95vw" className="max-h-[35dvh] w-full rounded-2xl object-cover md:max-h-none" />
          <div>
            <p className="text-3xl font-extrabold">{bike.name}</p>
            <p className="mt-1 text-ash">{bike.summary}</p>
            <p className="my-3">Выберите аккумулятор и подтвердите бронь у менеджера.</p>
            <div className="rounded-2xl border border-copper/30 bg-graphite-950/25 p-3">
              <p className="mb-2 font-bold">Аккумулятор</p>
              <div role="group" aria-label="Аккумулятор для брони" className="flex flex-wrap gap-2">{batteryOptions()}</div>
            </div>
            <p className="my-4 font-bold text-amber" aria-live="polite">{price == null ? "Уточнить цену" : formatPrice(price)}</p>
            <div className="flex flex-wrap gap-2">
              <ButtonLink variant="secondary" className={contact} href={site.phoneHref}>{site.phone}</ButtonLink>
              <ButtonLink variant="secondary" className={contact} href={`${site.telegram}?text=${encodeURIComponent(bookingMessage())}`}>Telegram</ButtonLink>
              <ButtonLink variant="secondary" className={contact} href={`${site.whatsapp}?text=${encodeURIComponent(bookingMessage())}`}>WhatsApp</ButtonLink>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );

  function bookingMessage() {
    const term = mode === "rent" ? periods.find((option) => option.id === period)?.label : `${buyout?.weeks} недель`;
    return `Здравствуйте! Хочу забронировать ${bike.name}. ${mode === "rent" ? "Аренда" : "Выкуп"}, ${selected?.batteryLabel}, ${term}.`;
  }
}
