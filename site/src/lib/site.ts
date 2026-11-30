/** Адрес уточнён заказчиком 20.11.2026. Телефон предоставлен заказчиком. */
export const site = {
  name: "Ю-Вело",
  legalName: "ООО «Ю-ВЕЛО»",
  tagline: "Аренда, выкуп и ремонт электровелосипедов",
  url: "https://u-velo.ru",
  inn: "4707064045",
  ogrn: "1264700009265",
  phone: "+7 (981) 535-22-02",
  phoneHref: "tel:+79815352202",
  avitoHref: "https://www.avito.ru/brands/20350e59e7474f3df92fa051a43b2e9c",
  email: "U-Velo@yandex.ru",
  address: "Санкт-Петербург, проспект Ветеранов, 202",
  mapsHref: "https://yandex.ru/maps/2/saint-petersburg/house/prospekt_veteranov_202/Z0kYdwdnTEwDQFtjfXRyd35gZw==/?ll=30.107619%2C59.836016&z=20.36",
  hours: "Ежедневно, 10:00–19:00",
  hoursShort: "10:00–19:00",
  telegram: "https://t.me/U_Velo",
  /** WhatsApp на основном номере — подтверждено заказчиком 23.11.2026. */
  whatsapp: "https://wa.me/79815352202",
  /** Счётчик Яндекс Метрики «Ю-Вело». */
  metrikaId: 114630576,

} as const;

/** Все точки выдачи Ю-Вело для карты на странице «Контакты». */
export const locations = [
  {
    label: "Проспект Ветеранов, 202",
    address: "Санкт-Петербург, проспект Ветеранов, 202",
    coords: [59.836016, 30.107619] as const,
    mapsHref: "https://yandex.ru/maps/2/saint-petersburg/house/prospekt_veteranov_202/Z0kYdwdnTEwDQFtjfXRyd35gZw==/?ll=30.107619%2C59.836016&z=20.36",
  },
  {
    label: "Маршала Казакова, 29к2",
    address: "Санкт-Петербург, улица Маршала Казакова, 29к2",
    coords: [59.861538, 30.212822] as const,
    mapsHref: "https://yandex.ru/maps/2/saint-petersburg/house/ulitsa_marshala_kazakova_29k2/Z0kYdAZiQUcFQFtjfXR3cHlgbQ==/?ll=30.212822%2C59.861538",
  },
] as const;

export const nav = [
  { href: "/uslugi/arenda", label: "Аренда" },
  { href: "/uslugi/pokupka", label: "Выкуп" },
  { href: "/uslugi/remont", label: "Ремонт" },
  { href: "/o-kompanii", label: "О компании" },
  { href: "/kontakty", label: "Контакты" },
] as const;
