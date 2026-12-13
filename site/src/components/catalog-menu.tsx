"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { bikes } from "@/data/bikes";
import { bikeHighlights } from "@/data/bikes";

export function CatalogMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  return (
    <div ref={root} className="xl:relative" onPointerEnter={event => {
      clearTimeout(timer.current);
      if (event.pointerType === "mouse") setOpen(true);
    }} onPointerLeave={event => {
      if (event.pointerType === "mouse") timer.current = window.setTimeout(() => setOpen(false), 160);
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <button ref={trigger} type="button" aria-controls="catalog-panel" aria-expanded={open}
        onClick={event => setOpen(event.detail && matchMedia("(hover: hover)").matches ? true : !open)}
        className="catalog-trigger flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-bold text-amber">
        Каталог <ChevronDown aria-hidden size={16} className={open ? "rotate-180" : ""} />
      </button>
      <div id="catalog-panel" inert={!open} data-lenis-prevent className="catalog-panel absolute inset-x-3 top-full pt-4 md:w-[35rem] md:right-auto md:left-1/2 md:-translate-x-1/2">
        <div className="max-h-[75dvh] overflow-auto rounded-2xl border border-amber/40 bg-gradient-to-br from-[#392820] to-[#633820] p-3 shadow-2xl">
          <ul className="grid gap-2 sm:grid-cols-2">
            {bikes.map((bike) => (
              <li key={bike.slug}>
                <Link href={`/catalog/${bike.slug}/`} onClick={() => setOpen(false)} className="catalog-model flex h-full items-center gap-2 rounded-xl border border-amber/20 bg-graphite-950/35 p-2">
                  <Image src={bike.photos[0].src} alt="" width={72} height={72} className="size-16 shrink-0 rounded-lg object-cover" />
                  <div className="text-sm">
                    <div className="font-extrabold">{bike.name}</div>
                    <p>{bikeHighlights(bike)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/catalog/" onClick={() => setOpen(false)} className="mt-2 inline-flex min-h-11 items-center px-2 font-bold text-amber">Все модели →</Link>
        </div>
      </div>
    </div>
  );
}
