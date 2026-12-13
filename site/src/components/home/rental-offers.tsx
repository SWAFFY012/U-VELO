import Image from "next/image";
import { Check, Gift } from "lucide-react";
import { ContactCard } from "@/components/contact-card";
import { Container } from "@/components/ui/container";

const accessories = [
  { label: "Зарядное устройство", image: "charger" },
  { label: "Шлем", image: "helmet" },
  { label: "Багажник", image: "rack" },
  { label: "Терморюкзак", image: "bag" },
  { label: "Зимние варежки на руль", image: "mitts" },
];

export function RentalOffers() {
  return (
    <section aria-labelledby="equipment-title" className="py-8 lg:py-14">
      <Container>
        <h2 className="h2" id="equipment-title">Аксессуары бесплатно с арендой</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {accessories.map(({ label, image }) => (
            <li key={label} className="equipment-photo-card">
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={`/photos/accessories/${image}.webp`}
                  width={512}
                  height={512}
                  sizes="(min-width: 1024px) 230px, (min-width: 640px) 30vw, 44vw"
                  alt=""
                  className="aspect-square w-full object-cover"
                />
                <span className="equipment-check"><Check size={14} aria-hidden="true" /></span>
              </div>
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <aside className="promo-panel mt-9 grid items-center gap-5 rounded-3xl p-6 text-graphite-950 sm:grid-cols-[auto_1fr] sm:p-9 lg:grid-cols-[auto_1fr_auto]">
          <Gift aria-hidden="true" className="size-12 sm:size-16" strokeWidth={1.4} />
          <div>
            <h3 className="text-2xl font-extrabold sm:text-4xl">Приведи друга и получи 2 200 ₽</h3>
            <p className="mt-1">Подробности акции расскажем в чате.</p>
          </div>
          <ContactCard offer />
        </aside>
      </Container>
    </section>
  );
}
