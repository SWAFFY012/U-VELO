"use client";

import { useState } from "react";
import { rentBikes } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";

export function Earnings() {
  const [hours, setHours] = useState(8);
  const [days, setDays] = useState(5);
  const [rate, setRate] = useState("");
  const [model, setModel] = useState(0);
  const bike = rentBikes[model];
  const rent = bike.rent.week;
  const hourly = Number(rate);
  const hasRate = Number.isFinite(hourly) && hourly > 0;
  const revenue = hours * days * hourly;

  return (
    <section aria-labelledby="earnings-title" className="py-10 lg:py-16">
      <Container>
        <h2 id="earnings-title" className="h2">Сколько останется после аренды</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="grid gap-5 rounded-3xl border border-copper/30 bg-graphite-800 p-5 sm:p-8">
            <label className="grid gap-2">Часов в день — {hours}
              <input className="accent-copper" type="range" min="1" max="12" value={hours} onChange={event => setHours(event.target.valueAsNumber)} />
            </label>
            <label className="grid gap-2">Дней в неделю — {days}
              <input className="accent-copper" type="range" min="1" max="7" value={days} onChange={event => setDays(event.target.valueAsNumber)} />
            </label>
            <label className="grid gap-2">Ваш доход за час, ₽
              <input className="rounded-xl border border-graphite-600 bg-graphite-950 p-3" type="number" min="1" inputMode="decimal" value={rate} onChange={event => setRate(event.target.value)} />
            </label>
            <label className="grid gap-2">Электровелосипед
              <select className="rounded-xl border border-graphite-600 bg-graphite-950 p-3" value={model} onChange={event => setModel(Number(event.target.value))}>
                {rentBikes.map((item, index) => <option key={item.slug} value={index}>{item.name}</option>)}
              </select>
            </label>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-copper/40 bg-gradient-to-br from-[#392820] to-[#633820] p-5 sm:p-8">
            <div aria-live="polite" className="space-y-3">
              <p>Аренда за неделю — {rent == null ? "уточнить" : formatPrice(rent)}</p>
              {hasRate && rent != null ? <>
                <p className="font-display text-4xl font-bold text-amber">{formatPrice(Math.round(revenue - rent))}</p>
                <p>За неделю после оплаты аренды. Прочие расходы и налоги не учтены.</p>
                <p>Доход до расходов — {formatPrice(Math.round(revenue))}. Аренду покрывают примерно {Math.ceil(rent / hourly)} ч работы.</p>
              </> : <p>Укажите свой доход за час, чтобы увидеть расчёт.</p>}
            </div>
            <ButtonLink className="mt-auto self-start" href={`/#bike-${bike.slug}`}>Выбрать {bike.name}</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
