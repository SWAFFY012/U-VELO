import Link from "next/link";
import { locations, nav, site } from "@/lib/site";
import { Container } from "./ui/container";
import { Logo } from "./ui/logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-graphite-700 bg-graphite-950">
      <Container className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.1fr_.8fr_1fr_1.3fr] lg:py-16 xl:grid-cols-[1.1fr_.8fr_1fr_1.3fr_auto] xl:gap-x-8">
        <div className="flex flex-col gap-5">
          <Link href="/" aria-label={`${site.name} — на главную`} className="self-start">
            <Logo className="w-48" />
          </Link>
          <p className="max-w-[34ch] text-silver">{site.tagline}.</p>
        </div>

        <nav aria-label="Разделы сайта">
          <h2 className="mb-4 font-bold text-chalk">Разделы</h2>
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center text-chalk transition-colors duration-150 hover:text-amber"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-bold text-chalk">Контакты</h2>
          <address className="flex flex-col not-italic">
            <a
              href={site.phoneHref}
              className="nums flex min-h-11 items-center font-semibold text-chalk transition-colors duration-150 hover:text-amber"
            >
              {site.phone}
            </a>
            <a href={site.telegram} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-chalk transition-colors duration-150 hover:text-amber">
              Telegram @U_Velo
              <span className="sr-only">, откроется в новой вкладке</span>
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-chalk transition-colors duration-150 hover:text-amber">
              WhatsApp
              <span className="sr-only">, откроется в новой вкладке</span>
            </a>
            {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="flex min-h-11 items-center text-chalk transition-colors duration-150 hover:text-amber"
            >
              {site.email}
            </a>
            ) : null}
          </address>
        </div>
        <div>
          <h2 className="mb-4 font-bold text-chalk">Точки выдачи</h2>
          <p className="text-sm text-silver">Санкт-Петербург</p>
          <ul className="my-2">
            {locations.map(({ label, mapsHref }) => (
              <li key={label}>
                <a href={mapsHref} className="flex min-h-11 items-center text-chalk underline decoration-graphite-600 underline-offset-4 hover:text-amber">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-silver">{site.hours}</p>
        </div>
        <div className="sm:col-span-2 lg:col-span-1 lg:col-start-4 xl:col-start-5">
          <h2 className="mb-4 font-bold text-chalk">Разработчик сайта</h2>
          <a
            href="https://alyy-web.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-silver underline underline-offset-4 transition-colors hover:text-amber"
          >
            alyy-web.vercel.app
            <span className="sr-only">, откроется в новой вкладке</span>
          </a>
        </div>
      </Container>

      <div className="border-t border-graphite-800">
        <Container className="flex flex-col gap-3 py-6 text-sm text-ash md:flex-row md:items-center md:justify-between">
          <p className="nums">
            {site.legalName} · ИНН {site.inn} · ОГРН {site.ogrn}
          </p>
          <Link
            href="/politika-konfidencialnosti"
            className="flex min-h-11 items-center underline decoration-graphite-600 underline-offset-4 transition-colors duration-150 hover:text-chalk"
          >
            Политика обработки персональных данных
          </Link>
        </Container>
      </div>
    </footer>
  );
}
