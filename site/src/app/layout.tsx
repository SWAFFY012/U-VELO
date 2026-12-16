import { QuickActions } from "@/components/quick-actions";
import type { CSSProperties } from "react";
import { PRELOADER_EXIT_S, preloaderStartupScript } from "@/components/preloader";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { OrganizationJsonLd } from "@/components/pages/organization-json-ld";
import { Metrika } from "@/components/metrika";
import { MotionProvider } from "@/components/motion-provider";
import { PageTransition } from "@/components/page-transition";
import { SmoothScroll } from "@/components/smooth-scroll";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

const nunito = localFont({
  variable: "--font-nunito",
  src: "./fonts/nunito-variable.ttf",
  weight: "200 1000",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — аренда, выкуп и ремонт электровелосипедов`,
    template: `%s — ${site.name}`,
  },
  description:
    "Электровелосипеды в аренду на неделю, продажа и выкуп, ремонт и обслуживание. Оформляем по договору. Выкуп с одной или двумя АКБ на 26 недель.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#382a24",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      style={{ "--intro-handoff-delay": `${PRELOADER_EXIT_S}s` } as CSSProperties}
      className={`${nunito.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: preloaderStartupScript }} />
        <PageTransition />
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[6px] focus:bg-copper focus:px-4 focus:py-3 focus:font-semibold focus:text-graphite-900"
        >
          Перейти к содержанию
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex flex-1 flex-col overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
          <QuickActions />
        </MotionProvider>
        <OrganizationJsonLd />
        <Metrika />
      </body>
    </html>
  );
}
