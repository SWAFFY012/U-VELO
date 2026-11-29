"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { goalForHref, hit, metrikaSnippet, reachGoal } from "@/lib/metrika";
import { site } from "@/lib/site";

/**
 * Яндекс Метрика: загрузка счётчика, просмотры при переходах внутри сайта
 * и цели по кликам на телефон, Telegram, WhatsApp и Авито.
 * Счётчик инициализирован с defer: true, поэтому первый просмотр отправляем вручную.
 */
export function Metrika() {
  const pathname = usePathname();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const url = window.location.href;
    hit(url, previous.current ?? document.referrer);
    previous.current = url;
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!link) return;
      const goal = goalForHref(link.getAttribute("href") ?? "");
      if (goal) reachGoal(goal, { path: window.location.pathname });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {metrikaSnippet}
      </Script>
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://mc.yandex.ru/watch/${site.metrikaId}`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}
