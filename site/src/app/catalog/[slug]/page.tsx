import { BatteryCharging, Check, Gauge, Route, Zap } from "lucide-react";
import { notFound } from "next/navigation";
import { bikes, bikeBySlug, bikeSpecRows } from "@/data/bikes";
import { BikeGallery } from "@/components/services/bike-gallery";
import { ModelBooking } from "@/components/services/model-booking";
import { ModelCards } from "@/components/services/model-cards";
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

  const specs = bikeSpecRows(bike);
  const range = specs.find(row => row.label === "Запас хода")?.value;
  const batteryRange = bike.additionalBuyouts?.find(offer => offer.rangeKm != null)?.rangeKm;
  const motor = specs.find(row => row.label === "Мотор")?.value;
  const buyoutMotor = bike.buyout?.motorW;
  const hasMotorPower = motor != null || buyoutMotor != null;
  const primarySpecs = [
    { icon: Route, label: "Запас хода", value: range ?? (batteryRange == null ? null : `до ${batteryRange} км с АКБ`) },
    { icon: BatteryCharging, label: "Аккумулятор", value: specs.find(row => row.label === "Аккумулятор")?.value },
    { icon: Gauge, label: "Максимальная скорость", value: specs.find(row => row.label === "Скорость")?.value },
    ...(hasMotorPower ? [{
      icon: Zap,
      label: motor == null && buyoutMotor != null ? "Мотор в версии под выкуп" : "Мотор",
      value: motor ?? (buyoutMotor == null ? null : `${buyoutMotor.toLocaleString("ru-RU")} Вт`),
    }] : []),
  ];
  const remainingSpecs = specs.filter(row => row.label === "Нагрузка");

  return <>
    <Container className="space-y-12 pt-28 pb-12">
      <div className="grid gap-6 lg:grid-cols-2">
        <BikeGallery photos={bike.photos} eager rounded />
        <div className="space-y-5">
          <p className="text-sm font-extrabold uppercase tracking-wider text-amber">{bike.manufacturer}</p>
          <h1 className="h1">{bike.name}</h1>
          <p className="text-2xl font-bold">{bike.tagline}</p>
          <p className="leading-relaxed text-silver">{bike.description}</p>
          <ul className="grid gap-2">
            {bike.advantages.map(item => <li key={item} className="flex gap-2">
              <Check aria-hidden size={20} className="mt-0.5 shrink-0 text-copper" />{item}
            </li>)}
          </ul>
          <ModelBooking bike={bike} />
        </div>
      </div>
      <section aria-labelledby="spec-title" className="space-y-4">
        <h2 id="spec-title" className="h2">Характеристики</h2>
        <dl className={hasMotorPower ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-3 sm:grid-cols-3"}>
          {primarySpecs.map(({ icon: Icon, label, value }) => <div key={label} className="earnings-glass rounded-2xl p-5">
            <Icon aria-hidden className="mb-3 text-copper" size={27} />
            <dt className="text-sm font-bold text-silver">{label}</dt>
            <dd className="mt-1 text-2xl font-black text-chalk lg:text-3xl">{value ?? "По запросу"}</dd>
          </div>)}
        </dl>
        {remainingSpecs.length > 0 && <dl className="flex flex-wrap gap-3">
          {remainingSpecs.map(({ label, value }) => <div key={label} className="flex gap-2 rounded-xl border border-white/10 px-4 py-2">
            <dt className="text-silver">{label}</dt><dd className="font-bold">{value}</dd>
          </div>)}
        </dl>}
      </section>
      <section aria-labelledby="other-title" className="space-y-5">
        <h2 id="other-title" className="h2">Другие модели электровелосипедов</h2>
        <ModelCards related models={bikes.filter(item => item.slug !== bike.slug)} />
      </section>
    </Container>
    <LeadBand />
  </>;
}
