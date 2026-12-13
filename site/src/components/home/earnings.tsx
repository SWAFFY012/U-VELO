"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { bikes, bikePackages } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { BookingDialog } from "@/components/services/booking-dialog";

function ScheduleSlider({ label, unit, max, value, onChange }: {
  label: string; unit: string; max: number; value: number; onChange: (value: number) => void;
}) {
  return <label className="grid gap-1">
    <span className="flex items-center justify-between gap-3 font-bold">{label}
      <span className="nums text-3xl text-amber" aria-hidden="true">{value} <small className="text-sm">{unit}</small></span>
    </span>
    <input className="earnings-range" type="range" min={1} max={max} value={value}
      style={{ "--progress": `${(value - 1) * 100 / (max - 1)}%` } as CSSProperties}
      onChange={event => onChange(event.target.valueAsNumber)} />
  </label>;
}

function Ticker({ value, ratio = false }: { value: number | null; ratio?: boolean }) {
  const element = useRef<HTMLSpanElement>(null);
  const current = useRef<number | null>(value);
  const formatter = ratio ? formatRatio : money;
  const [initialText] = useState(() => value == null ? "—" : formatter(value));
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    const from = current.current;
    const to = value;
    if (from == null || to == null || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = value;
      node.textContent = value == null ? "—" : formatter(value);
      return;
    }
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 240, 1);
      const next = from + (to - from) * (1 - (1 - progress) ** 3);
      current.current = next;
      node.textContent = formatter(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, formatter]);

  return <>
    <span ref={element} aria-hidden="true">{initialText}</span>
    <span className="sr-only">{value == null ? "Нет расчёта" : formatter(value)}</span>
  </>;
}
const ratioFormat = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const formatRatio = (value: number) => `×${ratioFormat.format(value)}`;
const money = (value: number) => formatPrice(Math.round(value));

export function Earnings() {
  const [hours, setHours] = useState(8);
  const [days, setDays] = useState(5);
  const [rate, setRate] = useState("");
  const [model, setModel] = useState(0);
  const [packageIndex, setPackageIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const bike = bikes[model];
  const mode = bike.rent.offered ? "rent" : "buyout";
  const packages = bikePackages(bike, mode);
  const selected = packages[packageIndex];
  const rent = mode === "rent" ? selected?.week ?? null : null;
  const hourly = Number(rate);
  const gross = hours * days * hourly;
  const revenue = rate !== "" && hourly >= 0 && Number.isFinite(gross) ? gross : null;
  const net = revenue == null || rent == null ? null : revenue - rent;
  const ratio = revenue != null && rent != null && rent > 0 ? revenue / rent : null;
  const weeks = bike.buyout?.weeks ?? 0;

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!picker.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <section aria-labelledby="earnings-title" className="py-10 lg:py-16">
      <Container>
        <h2 id="earnings-title" className="h2">Сколько останется после аренды</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-[5fr_6fr]">
          <div className="grid content-start gap-5 rounded-3xl border border-copper/30 bg-graphite-800 p-5 sm:p-8">
            <ScheduleSlider label="Часов в день" unit="ч" max={12} value={hours} onChange={setHours} />
            <ScheduleSlider label="Дней в неделю" unit="дн." max={7} value={days} onChange={setDays} />
            <label className="grid gap-2 font-bold">Ваш доход за час, ₽
              <input className="min-h-12 w-full rounded-xl border border-copper/35 bg-graphite-950 p-3" type="number" min="0" step="any" inputMode="decimal" value={rate} onChange={event => setRate(event.target.value)} />
            </label>
            <div ref={picker} className="relative grid gap-2" onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }} onKeyDown={event => {
              if (open && event.key === "Escape") {
                setOpen(false);
                trigger.current?.focus();
              }
            }}>
              <span id="earnings-model-label" className="font-bold">Электровелосипед</span>
              <button type="button" ref={trigger} id="earnings-model-trigger" aria-labelledby="earnings-model-label earnings-model-trigger"
                aria-expanded={open} aria-controls="earnings-models" onClick={() => setOpen(!open)}
                className="earnings-glass flex min-h-12 items-center justify-between gap-2 rounded-xl px-4 text-left font-bold hover:bg-copper/20">
                {bike.name}<ChevronDown aria-hidden size={18} className={open ? "rotate-180" : ""} />
              </button>
              <div id="earnings-models" inert={!open} data-open={open} className="earnings-menu earnings-glass absolute inset-x-0 top-[calc(100%+.4rem)] z-10 grid gap-1 rounded-2xl p-2">
                {bikes.map((item, index) => <button key={item.slug} type="button" aria-pressed={model === index}
                  className="min-h-12 rounded-xl px-3 text-left font-bold hover:bg-copper/25 aria-pressed:bg-copper/25"
                  onClick={() => {
                    setModel(index);
                    setPackageIndex(0);
                    setOpen(false);
                    trigger.current?.focus();
                  }}>{item.name}{!item.rent.offered && <span className="ml-2 text-sm font-normal">· под выкуп</span>}</button>)}
              </div>
            </div>
            <fieldset key={bike.slug} className="min-w-0 motion-safe:animate-[catalog-in_.24s_ease-out]">
              <legend className="mb-2 font-bold">Количество аккумуляторов</legend>
              <div className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
                {packages.map(({ batteryLabel, week }, index) => <Button key={batteryLabel} variant="flat" aria-pressed={packageIndex === index} onClick={() => setPackageIndex(index)}
                  className="calc-choice min-h-14 flex-col !gap-0.5 whitespace-normal px-2 py-2 text-center text-sm font-bold">
                  {batteryLabel}{week != null && <small>{formatPrice(week)} / нед.</small>}
                </Button>)}
              </div>
            </fieldset>
          </div>
          <div className="flex min-w-0 flex-col gap-4 rounded-3xl border border-copper/40 bg-gradient-to-br from-[#392820] to-[#633820] p-5 sm:p-8">
            <div aria-live="polite" className="grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <Metric label="Заработок за неделю" value={revenue} />
                <Metric label="Аренда за неделю" value={rent} />
              </div>
              <Metric label="Останется после аренды" value={net} featured />
              {mode === "buyout" ? <p className="text-sm">Эта модель доступна в аренду с выкупом. Выберите комплектацию, чтобы забронировать.</p>
                : revenue == null && <p className="text-sm">Введите доход за час для расчёта.</p>}
              {mode === "rent" && <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-copper/35 bg-graphite-950/30 p-4">
                <strong className="nums text-4xl font-black text-copper [text-shadow:0_0_18px_#ff8a2e50]"><Ticker value={ratio} ratio /></strong>
                <span className="text-sm">Заработок относительно стоимости аренды</span>
              </div>}
              <p className="text-sm text-silver">Без учёта налогов и прочих расходов</p>
            </div>
            <Button className="calc-book mt-auto min-h-14 w-full whitespace-normal text-lg" onClick={() => dialog.current?.showModal()}>
              Выбрать {bike.name}
            </Button>
          </div>
        </div>
        <BookingDialog dialogRef={dialog} bike={bike} mode={mode} batteryLabel={selected?.batteryLabel ?? ""}
          total={mode === "rent" ? rent : selected?.week == null ? null : selected.week * weeks}
          term={mode === "rent" ? "за 7 дней" : selected?.week == null ? "" : `${formatPrice(selected.week)} × ${weeks} недель`} />
      </Container>
    </section>
  );
}

function Metric({ label, value, featured = false }: { label: string; value: number | null; featured?: boolean }) {
  return <div className={`min-w-0 rounded-2xl border p-3 sm:p-4 ${featured ? "border-copper/40 bg-copper/10" : "border-white/10 bg-graphite-950/25"}`}>
    <p className="text-sm font-bold text-chalk">{label}</p>
    <strong className={`nums mt-1 block font-black tracking-tight ${featured ? "text-4xl text-copper sm:text-5xl" : "text-xl text-white sm:text-3xl"}`}>
      <Ticker value={value} />
    </strong>
  </div>;
}
