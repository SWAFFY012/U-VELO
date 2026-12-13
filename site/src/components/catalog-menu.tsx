"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import { bikes } from "@/data/bikes";
import { formatPrice } from "@/lib/format";

export function CatalogMenu() {
  const details = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!details.current?.contains(event.target as Node)) details.current?.removeAttribute("open");
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details ref={details} className="group/catalog xl:relative" onKeyDown={(event) => {
      if (event.key === "Escape" && details.current?.open) {
        details.current.open = false;
        trigger.current?.focus();
      }
    }}>
      <summary ref={trigger} className="flex min-h-11 cursor-pointer list-none items-center gap-1 whitespace-nowrap text-sm font-bold text-amber [&::-webkit-details-marker]:hidden">
        Каталог <ChevronDown aria-hidden="true" size={16} className="transition-transform duration-300 motion-reduce:transition-none group-open/catalog:rotate-180" />
      </summary>
      <div className="absolute inset-x-3 top-full max-h-[75dvh] overflow-auto rounded-2xl border border-amber/40 bg-gradient-to-br from-[#392820] to-[#633820] p-3 shadow-2xl catalog-panel md:left-auto md:w-[35rem] xl:top-[calc(100%+1rem)] xl:right-auto xl:left-1/2 xl:-translate-x-1/2">
        <ul className="grid gap-2 sm:grid-cols-2">
          {bikes.map((bike) => (
            <li key={bike.slug} className="rounded-xl border border-amber/20 bg-graphite-950/35 p-2">
              <Link href={bike.rent.offered ? "/uslugi/arenda" : "/uslugi/pokupka"} onClick={() => details.current?.removeAttribute("open")} className="flex items-center gap-2 rounded-lg hover:text-amber">
                <Image src={bike.photos[0].src} alt="" width={72} height={72} className="size-16 shrink-0 rounded-lg object-cover" />
                <div className="text-sm">
                  <div className="font-extrabold">{bike.name}</div>
                  {bike.rent.week != null && <div>Аренда от {formatPrice(bike.rent.week)}/нед.</div>}
                  {bike.buyout && <div>Выкуп от {formatPrice(bike.buyout.week)}/нед.</div>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#models-title" onClick={() => details.current?.removeAttribute("open")} className="mt-2 inline-flex min-h-11 items-center px-2 font-bold text-amber">Все модели →</Link>
      </div>
    </details>
  );
}
