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
      <section aria-labelledby="home-title" className="relative isolate flex min-h-[76svh] items-end overflow-hidden pt-24 pb-[3.5svh] lg:min-h-[86svh]">
        <picture className="absolute inset-0 -z-20 max-sm:top-[var(--header-row-height)]">
          <source media="(max-width: 640px)" srcSet="/photos/hero/facade-mobile.webp" />
          <Image src="/photos/hero/facade.webp" alt="" width={3840} height={2160} fetchPriority="high" className="size-full object-cover object-center [@media(min-aspect-ratio:3/2)]:object-[center_78%]" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#292220] via-transparent to-transparent" />
        <Container className="max-w-[1540px]">
          <p className="mb-4 font-display text-[clamp(1.4rem,5.3vw,5.25rem)] leading-[1.08] font-extrabold drop-shadow-[0_2px_12px_#21140e] max-sm:text-[7.5vw] max-sm:leading-[1.12] sm:mb-6">
            <span className="hidden sm:inline">
              <MarkerHighlight highlight="Зарабатывай с нами от 500 ₽/час" />
            </span>
            <span className="flex flex-col items-start gap-1.5 sm:hidden">
              <MarkerHighlight highlight="Зарабатывай с нами" />
              <MarkerHighlight highlight="от 500 ₽/час" />
            </span>
          </p>
          <h1 id="home-title" className="font-display text-[clamp(1rem,3.6vw,3.5rem)] max-sm:text-[5.8vw] leading-[1.12] font-normal tracking-[0.02em] text-chalk drop-shadow-[0_2px_12px_#21140e]">
            <span className="block sm:whitespace-nowrap">Аренда электровелосипедов для курьеров</span>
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
