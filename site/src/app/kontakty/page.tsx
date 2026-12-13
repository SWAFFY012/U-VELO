import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, type LucideIcon } from "lucide-react";
import { YandexBusinessMap } from "@/components/pages/yandex-business-map";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { site, locations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: `Адрес точки выдачи ${site.name}, условия визита, телефон и связь через Авито. Свяжитесь с нами, чтобы уточнить наличие и время визита.`,
  alternates: { canonical: "/kontakty" },
};

const linkClass =
  "inline-flex min-h-11 items-center text-amber font-semibold transition-colors duration-150 hover:text-chalk";

function ContactCard({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 rounded-3xl border border-copper/25 bg-gradient-to-br from-[#3a2922] via-[#513124] to-[#723d23] p-4 shadow-lg sm:gap-4 lg:p-6">
      <Icon aria-hidden="true" strokeWidth={1.75} className="size-11 shrink-0 rounded-2xl bg-copper/10 p-2.5 text-copper" />
      <div className="flex min-w-0 flex-col gap-1">
        <dt className="text-base font-bold text-chalk">{label}</dt>
        <dd className="text-base text-chalk lg:text-lg">{children}</dd>
      </div>
    </div>
  );
}

const newTabHint = <span className="sr-only">, откроется в новой вкладке</span>;

export default function ContactsPage() {
  return (
    <>
      <section aria-labelledby="contacts-title" className="contacts-slats">
        <Container className="pt-32 pb-16 lg:pt-40 lg:pb-24">
          <SectionHeading
            as="h1"
            id="contacts-title"
            title="Контакты"
            lead="Свяжитесь с нами по вопросам аренды, выкупа или ремонта. Перед приездом согласуйте время визита."
          />

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8">
            {locations.map((location) => (
              <section key={location.mapsHref} aria-label={location.address} className="min-w-0">
                <h2 className="mb-3 text-lg font-semibold text-chalk">{location.label}</h2>
                <YandexBusinessMap location={location} />
              </section>
            ))}
          </div>

          <address className="mt-5 not-italic">
            <dl className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {locations.map((location) => (
                <ContactCard key={location.mapsHref} icon={MapPin} label="Адрес точки выдачи">
                  <p>{location.address}</p>
                  <a href={location.mapsHref} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-sm`}>
                    Открыть в Яндекс Картах{newTabHint}
                  </a>
                </ContactCard>
              ))}
              <ContactCard icon={Clock} label="График работы">
                <span className="nums inline-block py-2">{site.hours}</span>
              </ContactCard>
              <ContactCard icon={Phone} label="Телефон">
                <a id="phone" href={site.phoneHref} className={`${linkClass} nums text-lg lg:text-2xl`}>{site.phone}</a>
              </ContactCard>
              <ContactCard icon={Mail} label="Электронная почта">
                <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
              </ContactCard>
              <ContactCard icon={MessageCircle} label="Написать нам">
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    { name: "Telegram", href: site.telegram, icon: Send },
                    { name: "WhatsApp", href: site.whatsapp, icon: MessageCircle },
                    { name: "Авито", href: site.avitoHref, icon: MessageCircle },
                  ].map(({ name, href, icon: Icon }) => (
                    <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                      className={`${linkClass} gap-2 rounded-full border border-copper/40 bg-copper/10 px-3 text-sm hover:bg-graphite-950`}>
                      <Icon aria-hidden="true" size={16} />
                      {name}{newTabHint}
                    </a>
                  ))}
                </div>
              </ContactCard>
            </dl>
          </address>
        </Container>
      </section>
    </>
  );
}
