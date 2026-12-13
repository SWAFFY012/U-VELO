"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { nav, site } from "@/lib/site";
import { PreloaderSketch } from "./preloader";
import { ButtonLink } from "./ui/button";
import { LedLine } from "./ui/led-line";
import { Logo } from "./ui/logo";
import { CatalogMenu } from "./catalog-menu";
import { scrollToTop } from "./smooth-scroll";

export function SiteHeader() {
  const pathname = usePathname();
  const [hiddenPath, setHiddenPath] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const scrollPosition = () => Math.max(0, Math.min(
      window.scrollY,
      document.documentElement.scrollHeight - window.innerHeight,
    ));
    let previous = scrollPosition();
    let distanceDown = 0;

    function onScroll() {
      const current = scrollPosition();
      const delta = current - previous;
      previous = current;

      if (current < 16 || delta < 0) {
        distanceDown = 0;
        setHiddenPath(null);
      } else if (delta > 0) {
        distanceDown += delta;
        if (distanceDown >= 10) setHiddenPath(pathname);
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      data-hidden={hiddenPath === pathname && !open}
      data-menu-open={open}
      className="site-header fixed inset-x-0 top-0 z-50"
    >
      <div className="site-header__surface" aria-hidden="true">
        <div className="preloader__grid" />
        <LedLine full className="absolute inset-x-0 bottom-0" />
      </div>
      <div className="site-header__row mx-auto flex w-full items-center justify-between gap-2 xl:gap-4">
        <Link href="/" aria-label={`${site.name} — на главную`} className="site-header__brand shrink-0"
          onClick={(e) => {
            close();
            if (pathname === "/") {
              e.preventDefault();
              scrollToTop();
            }
          }}
        >
          <span className="site-header__logo">
            <PreloaderSketch />
            <Logo eager decorative className="size-full" />
          </span>
        </Link>

        <CatalogMenu />

        <nav aria-label="Основное меню" className="hidden flex-1 xl:block">
          <ul className="flex items-center justify-evenly">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center px-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-150",
                    isActive(item.href) ? "text-amber" : "text-silver hover:text-chalk",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="nums hidden min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-semibold whitespace-nowrap text-chalk transition-colors duration-150 hover:text-amber md:flex"
          >
            <Phone aria-hidden="true" strokeWidth={1.75} className="size-4 text-copper" />
            {site.phone}
          </a>
          <ButtonLink href="/kontakty" className="hidden sm:inline-flex">
            Связаться с нами
          </ButtonLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 items-center justify-center rounded-[6px] text-chalk transition-colors duration-150 hover:text-amber xl:hidden"
          >
            {open ? (
              <X aria-hidden="true" strokeWidth={1.75} className="size-6" />
            ) : (
              <Menu aria-hidden="true" strokeWidth={1.75} className="size-6" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="site-header__menu fixed inset-x-0 bottom-0 overflow-y-auto xl:hidden"
        >
          <nav aria-label="Мобильное меню" className="px-5 pt-4 pb-10 sm:px-8">
            <ul className="divide-y divide-graphite-700 border-b border-graphite-700">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-16 items-center font-display text-xl font-medium tracking-[-0.02em]",
                      isActive(item.href) ? "text-amber" : "text-chalk",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <ButtonLink href="/kontakty" size="lg" onClick={close}>
                Связаться с нами
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="secondary" size="lg" className="nums">
                <Phone aria-hidden="true" strokeWidth={1.75} className="size-4" />
                {site.phone}
              </ButtonLink>
              <p className="mt-3 text-[0.9375rem] text-ash">{site.hours}</p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
