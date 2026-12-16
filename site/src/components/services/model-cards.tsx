import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { bikeHighlights, type Bike } from "@/data/bikes";

export function ModelCards({ models, related = false }: { models: Bike[]; related?: boolean }) {
  return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {models.map(bike => <li key={bike.slug}>
      <Link href={`/catalog/${bike.slug}/`} className="block h-full overflow-hidden rounded-2xl border border-graphite-600 bg-graphite-800 hover:border-copper">
        <Image src={bike.photos[0].src} alt={bike.photos[0].alt} width={bike.photos[0].width} height={bike.photos[0].height} className="aspect-video w-full object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
        <div className="space-y-2 p-5">
          <h3 className="text-xl font-bold text-amber">{bike.name} →</h3>
          <p className="text-silver">{related ? bike.tagline : bikeHighlights(bike)}</p>
          {related && <>
            <p className="font-bold">{bike.rent.week != null
              ? `${bike.rent.weeklyPackages && bike.rent.weeklyPackages.length > 1 ? "От " : ""}${formatPrice(bike.rent.week)} / нед.`
              : bike.buyout ? `Выкуп от ${formatPrice(bike.buyout.week)} × ${bike.buyout.weeks} недель` : "Уточнить стоимость аренды"}</p>
            <span className="inline-flex min-h-11 items-center rounded-lg border border-copper/35 px-4 font-bold text-amber">Подробнее →</span>
          </>}
        </div>
      </Link>
    </li>)}
  </ul>;
}
