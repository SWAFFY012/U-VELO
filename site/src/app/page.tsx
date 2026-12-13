import Image from "next/image";
import { RentalOffers } from "@/components/home/rental-offers";
import { Reviews } from "@/components/home/reviews";
import { BikeCalculator } from "@/components/home/bike-calculator";
import { Container } from "@/components/ui/container";
import { Advantages, Faq, Gallery, LeadBand, Models, Steps } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="home-title" className="relative isolate overflow-hidden pt-28 pb-10 lg:pt-32 lg:pb-14">
        <picture className="absolute inset-0 -z-20">
          <source media="(max-width: 640px)" srcSet="/photos/hero/facade-mobile.webp" />
          <Image src="/photos/hero/facade.webp" alt="" width={3840} height={2160} fetchPriority="high" className="size-full object-cover object-top" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#24170f]/75 via-[#24170f]/20 to-[#292220]" />
        <Container>
          <h1 id="home-title" className="h1 mb-6 max-w-[24ch] text-balance drop-shadow-lg">
            Аренда электровелосипедов <span className="text-copper">для курьеров</span>
          </h1>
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
