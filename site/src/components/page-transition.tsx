"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const SLATS = 7;
/** Время закрытия/открытия жалюзи вместе с задержками ламелей, мс. */
const COVER_MS = 480;

type Phase = "idle" | "cover" | "reveal";

/**
 * Переход между страницами «жалюзи»: по клику на внутреннюю ссылку ламели
 * закрывают экран, страница меняется, ламели открываются.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const origin = useRef("");
  const timer = useRef<number | undefined>(undefined);

  const setTransition = useCallback((next: Phase) => {
    window.clearTimeout(timer.current);
    phaseRef.current = next;
    setPhase(next);
    if (next === "reveal") {
      timer.current = window.setTimeout(() => {
        phaseRef.current = "idle";
        setPhase("idle");
      }, COVER_MS);
    }
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      event.preventDefault();
      if (phaseRef.current === "cover" && origin.current === window.location.pathname) return;
      origin.current = window.location.pathname;
      setTransition("cover");
      timer.current = window.setTimeout(() => {
        timer.current = window.setTimeout(() => setTransition("reveal"), 1200);
        router.push(url.pathname + url.search + url.hash);
      }, COVER_MS);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(timer.current);
    };
  }, [router, setTransition]);

  useEffect(() => {
    if (phaseRef.current !== "cover") return;
    // Next управляет прокруткой и якорями, включая восстановление при возврате.
    const frame = window.requestAnimationFrame(() => {
      if (origin.current !== window.location.pathname) setTransition("reveal");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, setTransition]);

  return (
    <div className="blinds" data-phase={phase} aria-hidden="true">
      {Array.from({ length: SLATS }, (_, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
}
