"use client";

import Image from "next/image";
import { Phone, Send, MessageCircle } from "lucide-react";
import { useId, type Ref } from "react";
import type { Bike, BikePhoto } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { Button, ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

const contact = "booking-contact min-h-14 whitespace-normal px-3 text-center font-bold";

export function BookingDialog({ dialogRef, bike, photo = bike.photos[0], mode, batteryLabel, total, term }: {
  dialogRef: Ref<HTMLDialogElement>;
  bike: Bike;
  photo?: BikePhoto;
  mode: "rent" | "buyout";
  batteryLabel: string;
  total: number | null | undefined;
  term: string;
}) {
  const titleId = useId();
  const service = mode === "rent" ? "Аренда" : "Выкуп";
  const message = `Здравствуйте! Хочу забронировать ${bike.name}. ${service}, ${batteryLabel}, ${total == null ? "уточнить цену" : formatPrice(total)} ${term}.`;
  return (
    <dialog data-lenis-prevent ref={dialogRef} className="fixed inset-0 m-auto max-h-[85dvh] w-[min(62rem,calc(100%-1.5rem))] rounded-3xl border border-copper/50 bg-[#432b1f] p-6 text-chalk backdrop:bg-black/75 backdrop:backdrop-blur-sm motion-safe:open:animate-[catalog-in_.24s_ease-out]" aria-labelledby={titleId}>
      <form method="dialog" className="mb-3 text-right"><Button variant="secondary" type="submit">Закрыть</Button></form>
      <h2 id={titleId} className="mb-4 text-lg font-bold">Бронь байка</h2>
      <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-7">
        <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
          sizes="(min-width: 768px) 480px, 95vw" className="max-h-[35dvh] w-full rounded-2xl object-cover md:max-h-none" />
        <div>
          <p className="text-3xl font-extrabold">{bike.name}</p>
          <p className="mt-1 text-ash">{bike.summary}</p>
          <p className="mt-3 font-bold">{mode === "rent" ? "Аренда" : "Выкуп"} · {batteryLabel}</p>
          {mode === "buyout" && <p className="mt-4 text-sm font-bold">Общая цена выкупа</p>}
          <p className="mt-2 text-5xl font-black tracking-tight text-amber sm:text-6xl">{total == null ? "Уточнить цену" : formatPrice(total)}</p>
          <p className="mb-4">{term}</p>
          <div className="grid gap-3 min-[460px]:grid-cols-2 md:max-lg:grid-cols-1">
            <ButtonLink variant="flat" className={contact + " col-span-full"} href={site.phoneHref}><Phone aria-hidden size={21} />Позвонить</ButtonLink>
            <ButtonLink variant="flat" className={contact} href={`${site.telegram}?text=${encodeURIComponent(message)}`}><Send aria-hidden size={21} />Написать в Telegram</ButtonLink>
            <ButtonLink variant="flat" className={contact} href={`${site.whatsapp}?text=${encodeURIComponent(message)}`}><MessageCircle aria-hidden size={21} />Написать в WhatsApp</ButtonLink>
          </div>
        </div>
      </div>
    </dialog>
  );
}
