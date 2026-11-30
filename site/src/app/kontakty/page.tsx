import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, type LucideIcon } from "lucide-react";
import { LocationMap } from "@/components/pages/yandex-map";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { site, locations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: `Адрес точки выдачи ${site.name}, условия визита, телефон и связь через Авито. Свяжитесь с нами, чтобы уточнить наличие и время визита.`,
  alternates: { canonical: "/kontakty" },
};

const linkClass =
  "inline-flex min-h-11 items-center text-chalk underline decoration-graphite-600 underline-offset-4 transition-colors duration-150 hover:text-amber";

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 py-5">
      <Icon aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-copper" />
      <div className="flex min-w-0 flex-col gap-1">
        <dt className="text-[0.9375rem] text-ash">{label}</dt>
        <dd className="text-lg text-chalk">{children}</dd>
      </div>
    </div>
  );
}

const [veteranov, kazakova] = locations;

const newTabHint = <span className="sr-only">, откроется в новой вкладке</span>;

export default function ContactsPage() {
  return (
    <>
      <section aria-labelledby="contacts-title" className="slats">
        <Container className="pt-32 pb-16 lg:pt-40 lg:pb-24">
          <SectionHeading
            as="h1"
            id="contacts-title"
            title="Контакты"
            lead="Свяжитесь с нами по вопросам аренды, выкупа или ремонта. Перед приездом согласуйте время визита."
          />

          <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <address className="not-italic">
              <dl className="divide-y divide-graphite-700 border-y border-graphite-700">
                <Row icon={MapPin} label="Адреса точек выдачи">
                  {locations.map((loc, i) => (
                    <div key={i} className={i > 0 ? "mt-3" : ""}>
                      {loc.address}
                      <a href={loc.mapsHref} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-1 text-sm`}>
                        Открыть в Яндекс Картах
                        {newTabHint}
                      </a>
                    </div>
                  ))}
                </Row>
                <Row icon={Clock} label="График работы">
                  <span className="nums">{site.hours}</span>
                </Row>
                <Row icon={Phone} label="Телефон">
                  <a id="phone" href={site.phoneHref} className={linkClass}>{site.phone}</a>
                </Row>
                <Row icon={Mail} label="Электронная почта">
                  <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
                </Row>
                <Row icon={Send} label="Telegram">
                  <a href={site.telegram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    @U_Velo
                    {newTabHint}
                  </a>
                </Row>
                <Row icon={MessageCircle} label="WhatsApp">
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Написать в WhatsApp
                    {newTabHint}
                  </a>
                </Row>
                <Row icon={MessageCircle} label="Связь">
                  <a
                    href={site.avitoHref}
                    className="nums inline-flex min-h-11 items-center text-xl font-semibold text-chalk transition-colors duration-150 hover:text-amber"
                  >
                    Написать в Авито
                  </a>
                </Row>

              </dl>

            </address>

            <div className="grid min-w-0 gap-8">
              <section aria-labelledby="map-veteranov">
                <h2 id="map-veteranov" className="mb-3 text-lg font-semibold text-chalk">{veteranov.address}</h2>
                <iframe
                  title={`Яндекс Карты — ${veteranov.address}`}
                  src="https://yandex.ru/map-widget/v1/?mode=search&oid=89587318089&ol=biz"
                  loading="lazy"
                  className="block aspect-square w-full rounded-[24px] border border-graphite-700 bg-graphite-800 sm:aspect-[4/3]"
                />
              </section>
              <section aria-labelledby="map-kazakova">
                <h2 id="map-kazakova" className="mb-3 text-lg font-semibold text-chalk">{kazakova.address}</h2>
                <LocationMap location={kazakova} />
              </section>
            </div>
          </div>
        </Container>
      </section>


    </>
  );
}
