"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import type { locations } from "@/lib/site";

type YandexMap = {
  destroy(): void;
  geoObjects: { add(marker: unknown): void };
  behaviors: { disable(behavior: string): void };
};

type YandexApi = {
  ready(callback: () => void): void;
  Map: new (element: HTMLElement, state: { center: number[]; zoom: number; controls: string[] }) => YandexMap;
  Placemark: new (coordinates: number[], properties: { hintContent: string; balloonContent: string }) => unknown;
};

const apiUrl = "https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey=" +
  process.env.NEXT_PUBLIC_YANDEX_MAPS_KEY;

export function YandexBusinessMap({ location }: { location: (typeof locations)[0] }) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<YandexMap>(null);

  useEffect(() => () => {
    map.current?.destroy();
    map.current = null;
  }, []);

  function initializeMap() {
    const api = (window as Window & { ymaps?: YandexApi }).ymaps;
    api?.ready(() => {
      if (!container.current || map.current) return;
      const center = [...location.coords];
      const instance = new api.Map(container.current, { center, zoom: 17, controls: ["zoomControl"] });
      map.current = instance;
      instance.behaviors.disable("scrollZoom");
      instance.geoObjects.add(new api.Placemark(center, {
        hintContent: "Ю-Вело",
        balloonContent: `<strong>Ю-Вело</strong><br>${location.address}<br><a href="${location.mapsHref}" target="_blank" rel="noopener noreferrer">Открыть карточку в Яндекс Картах</a>`,
      }));
    });
  }

  return (
    <div className="relative isolate aspect-square overflow-hidden rounded-[24px] border border-graphite-700 bg-graphite-800 sm:aspect-[4/3]">
      <a href={location.mapsHref} className="absolute inset-0 grid place-items-center p-6 text-chalk underline">
        Открыть карточку в Яндекс Картах
      </a>
      <div ref={container} aria-label={`Яндекс Карты — ${location.address}`} className="pointer-events-none absolute inset-0 [&>*]:pointer-events-auto" />
      {process.env.NEXT_PUBLIC_YANDEX_MAPS_KEY && (
        <Script src={apiUrl} onReady={initializeMap} />
      )}
    </div>
  );
}
