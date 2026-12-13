import { formatPrice } from "@/lib/format";
import { notFound } from "next/navigation";
import { bikes, bikeBySlug, bikeHighlights } from "@/data/bikes";
import { BikeGallery } from "@/components/services/bike-gallery";
import { SpecList } from "@/components/services/spec-list";
import { ModelCards } from "@/components/services/model-cards";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LeadBand } from "@/components/home/sections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return bikes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const bike = bikeBySlug((await params).slug);
  return bike ? { title: bike.name, description: bike.summary } : {};
}

export default async function ModelPage({ params }: Props) {
  const bike = bikeBySlug((await params).slug);
  if (!bike) notFound();

  return <>
    <Container className="space-y-12 pt-28 pb-12">
      <div className="grid gap-6 lg:grid-cols-2">
        <BikeGallery photos={bike.photos} eager />
        <div className="space-y-4">
          <h1 className="h1">{bike.name}</h1>
          <p>{bike.summary}</p>
          <ButtonLink variant="secondary" href="/kontakty">Связаться с нами</ButtonLink>
          <p className="text-amber">{bikeHighlights(bike)}</p>
          <div className="rounded-2xl border border-copper/30 bg-graphite-800 p-4">
            {bike.rent.week != null && <p>Аренда от {formatPrice(bike.rent.week)} в неделю</p>}
            {bike.buyout && <p>Выкуп от {formatPrice(bike.buyout.week * bike.buyout.weeks)} за {bike.buyout.weeks} недель</p>}
          </div>
          <ButtonLink href={`/#bike-${bike.slug}`}>{bike.rent.offered ? "Рассчитать аренду" : "Рассчитать выкуп"}</ButtonLink>
        </div>
      </div>
      <section aria-labelledby="spec-title" className="space-y-4">
        <h2 id="spec-title" className="h2">Характеристики</h2>
        <SpecList bike={bike} />
        {bike.specNote && <p className="text-silver">{bike.specNote}</p>}
      </section>
      <section aria-labelledby="other-title" className="space-y-5">
        <h2 id="other-title" className="h2">Другие модели</h2>
        <ModelCards models={bikes.filter(item => item.slug !== bike.slug)} />
      </section>
    </Container>
    <LeadBand />
  </>;
}
