import Image from "next/image";
import { RentalOffers } from "@/components/home/rental-offers";
import { Reviews } from "@/components/home/reviews";
import { BikeCalculator } from "@/components/home/bike-calculator";
import { Container } from "@/components/ui/container";
import { Advantages, Faq, Gallery, LeadBand, Models, Steps } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="home-title" className="relative isolate flex min-h-[76svh] items-end overflow-hidden pt-24 pb-[11svh] lg:min-h-[min(86svh,56rem)]">
        <picture className="absolute inset-0 -z-20">
          <source media="(max-width: 640px)" srcSet="/photos/hero/facade-mobile.webp" />
          <Image src="/photos/hero/facade.webp" alt="" width={3840} height={2160} fetchPriority="high" className="size-full object-cover object-center" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#292220] via-transparent to-transparent" />
        <Container>
          <h1 id="home-title" className="font-display text-[clamp(.95rem,5.4vw,4.5rem)] leading-[1.08] font-extrabold drop-shadow-[0_2px_12px_#21140e]">
            <span className="block whitespace-nowrap">Аренда электровелосипедов</span>
            <span className="mt-2 block w-fit rounded-[.22em] bg-gradient-to-br from-[#ffd18c] via-[#ffac54] to-[#ff8429] px-[.24em] pt-[.04em] pb-[.11em] text-[1.29em] text-[#2b160e] drop-shadow-none shadow-[0_8px_34px_#ff872946]">для курьеров</span>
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
      <Models />
      <Steps />
      <Gallery />
      <Reviews />
      <Faq />
      <LeadBand />
    </>
  );
}
