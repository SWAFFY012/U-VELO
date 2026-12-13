"use client";

import Image from "next/image";
import type { Ref } from "react";
import type { Bike, BikePhoto } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { ContactActions, ContactDialog } from "./contact-dialog";

export function BookingDialog({ dialogRef, bike, photo = bike.photos[0], mode, batteryLabel, total, term }: {
  dialogRef: Ref<HTMLDialogElement>;
  bike: Bike;
  photo?: BikePhoto;
  mode: "rent" | "buyout";
  batteryLabel: string;
  total: number | null | undefined;
  term: string;
}) {
  const service = mode === "rent" ? "Аренда" : "Выкуп";
  const message = `Здравствуйте! Хочу забронировать ${bike.name}. ${service}, ${batteryLabel}, ${total == null ? "уточнить цену" : formatPrice(total)} ${term}.`;
  return (
    <ContactDialog dialogRef={dialogRef} title="Бронь байка">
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
            <ContactActions message={message} />
          </div>
        </div>
      </div>
    </ContactDialog>
  );
}
