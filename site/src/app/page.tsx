import { Earnings } from "@/components/home/earnings";
import { MarkerHighlight } from "@/components/ui/marker-highlight";
import Image from "next/image";
import { RentalOffers } from "@/components/home/rental-offers";
import { Reviews } from "@/components/home/reviews";
import { BikeCalculator } from "@/components/home/bike-calculator";
import { Container } from "@/components/ui/container";
import { Advantages, Faq, Gallery, LeadBand, Steps } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="home-title" className="relative isolate flex min-h-[76svh] items-end overflow-hidden pt-24 pb-[4svh] lg:min-h-[86svh]">
        <picture className="absolute inset-0 -z-20 max-sm:top-[var(--header-row-height)]">
          <source media="(max-width: 640px)" srcSet="/photos/hero/facade-mobile.webp" />
          <Image src="/photos/hero/facade.webp" alt="" width={3840} height={2160} fetchPriority="high" className="size-full object-cover object-center [@media(min-aspect-ratio:3/2)]:object-[center_78%]" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#292220] via-transparent to-transparent" />
        <Container className="max-w-[1540px]">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber/50 bg-graphite-950/75 px-4 py-1.5 text-sm font-bold text-amber shadow-lg backdrop-blur-sm sm:mb-4 sm:text-base">
            <span aria-hidden="true" className="size-2 rounded-full bg-copper" />
            После 1-й недели — оплата по дням
          </p>
          <h1 id="home-title" className="font-display text-[clamp(.95rem,6.05vw,5.5rem)] max-sm:text-[8.4vw] leading-[1.08] font-extrabold drop-shadow-[0_2px_12px_#21140e]">
            <span className="block sm:whitespace-nowrap">Аренда электровелосипедов</span>
            <MarkerHighlight highlight="для курьеров" className="mt-2" />
          </h1>
        </Container>
      </section>
      <section aria-label="Калькулятор аренды и выкупа" className="bg-[#292220] py-6 lg:py-10">
        <Container className="max-w-[1480px]">
          <BikeCalculator />
        </Container>
      </section>
      <RentalOffers />
      <Advantages />
      <Earnings />
      <Steps />
      <Gallery />
      <Reviews />
      <Faq />
      <LeadBand />
    </>
  );
}
