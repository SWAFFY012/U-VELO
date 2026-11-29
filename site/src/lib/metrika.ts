import { site } from "@/lib/site";

import type { MetrikaGoal } from "@/lib/metrika-goals";

export { goalForHref, type MetrikaGoal } from "@/lib/metrika-goals";

type Ym = (id: number, method: string, ...args: unknown[]) => void;

export function reachGoal(goal: MetrikaGoal, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const ym = (window as unknown as { ym?: Ym }).ym;
  if (typeof ym !== "function") return;
  try {
    ym(site.metrikaId, "reachGoal", goal, params);
  } catch {
    // Аналитика не должна ломать сайт.
  }
}

export function hit(url: string, referer?: string) {
  if (typeof window === "undefined") return;
  const ym = (window as unknown as { ym?: Ym }).ym;
  if (typeof ym !== "function") return;
  try {
    ym(site.metrikaId, "hit", url, referer ? { referer } : undefined);
  } catch {
    // Аналитика не должна ломать сайт.
  }
}

/** Код загрузки счётчика (официальный сниппет Метрики). */
export const metrikaSnippet = `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js?id=${site.metrikaId}","ym");ym(${site.metrikaId},"init",{ssr:true,webvisor:true,clickmap:true,accurateTrackBounce:true,trackLinks:true,defer:true});`;
