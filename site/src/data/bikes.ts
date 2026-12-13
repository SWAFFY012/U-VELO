/**
 * Подтверждённые сведения из скриншотов объявлений Авито, переданных в ноябре 2026 года.
 * null означает, что значение не опубликовано, а не нулевую цену или характеристику.
 * Расхождения и неподтверждённые параметры — в docs/avito-data.md.
 */
export interface BikePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  description?: string;
}

export interface Bike {
  slug: "wenbox-u2" | "wenbox-u2-pro" | "strong-gs350" | "wenbox-u7";
  name: string;
  /** Короткое описание одной строкой. */
  summary: string;
  manufacturer: string;
  tagline: string;
  description: string;
  advantages: [string, string, string];
  color: string;
  specs: {
    rangeKm: number | null;
    batteryAh: number | null;
    voltage: number | null;
    maxSpeedKmh: number | null;
    motorW: number | null;
    loadKg: number | null;
  };
  batteryNote?: string;
  specNote?: string;
  rent: { offered: boolean; day: number | null; week: number | null; month: number | null; deposit: number | null; weeklyPackages?: { week: number; batteryLabel: string }[] };
  buyout?: { week: number; weeks: number; batteryIncluded: boolean; batteryLabel?: string; rangeKm?: number; motorW?: number; requirements: string[] };
  additionalBuyouts?: { week: number; batteryLabel: string; rangeKm?: number; noDeposit?: boolean; requirements?: string[] }[];
  photos: BikePhoto[];
}

const photo = (file: string, alt: string, caption?: string): BikePhoto => ({
  src: `/photos/${file}.jpg`,
  alt,
  width: 1280,
  height: 960,
  caption,
});

const strongBase = { week: 4900, batteryLabel: "Без аккумулятора" };
const strongWithOneBattery = { week: 6700, batteryLabel: "С одним аккумулятором" };
const strongWithTwoBatteries = { week: 7400, batteryLabel: "С двумя аккумуляторами" };

const u7Base = { week: 4900, batteryLabel: "Без аккумулятора" };
const u7WithBattery = { week: 7400, batteryLabel: "1 × 60 В / 55 А·ч" };

export const bikes: Bike[] = [
  {
    slug: "wenbox-u2",
    name: "Wenbox U2",
    manufacturer: "Wenbox",
    tagline: "Для ежедневных маршрутов доставки",
    description: "Багажник помогает перевозить сумку с заказами, а светодиодная фара освещает дорогу на вечерних маршрутах. Дисковые тормоза пригодятся на сменах с частыми остановками.",
    advantages: ["Багажник для сумки с заказами", "Светодиодная фара для вечерних смен", "Дисковые тормоза"],
    summary: "Рабочая лошадка для доставки: багажник, дисковые тормоза, яркая фара.",
    color: "Чёрный с оранжевым",
    specs: { rangeKm: 80, batteryAh: 45, voltage: 60, maxSpeedKmh: 60, motorW: null, loadKg: null },
    specNote: "Модель 2026 года. В описаниях указано до 80 км с одной АКБ и до 160 км с двумя АКБ 60 В / 45 А·ч. Комплектацию с двумя АКБ уточняйте при обращении.",
    rent: { offered: true, day: 850, week: 4900, month: 18000, deposit: null },
    photos: [
      photo("r5-01", "Wenbox U2, вид спереди", "Wenbox U2"),
      photo("r5-02", "Wenbox U2, вид сбоку"),
      photo("r5-03", "Wenbox U2, вид сзади сбоку"),
      photo("r5-04", "Wenbox U2, вид сзади"),
      photo("r5-05", "Wenbox U2: сиденье и багажник"),
      photo("r5-06", "Wenbox U2: переднее колесо и дисковый тормоз"),
      photo("r5-07", "Wenbox U2: светодиодная фара"),
      photo("r5-08", "Wenbox U2: дисплей на руле"),
    ],
  },
  {
    slug: "wenbox-u2-pro",
    name: "Wenbox U2 Pro",
    manufacturer: "Wenbox",
    tagline: "Для долгих смен в седле",
    description: "Широкое сиденье со спинкой удобно на длинных маршрутах, а задняя подвеска смягчает неровности. Дополнительный багажник даёт место для сумки с заказами.",
    advantages: ["Широкое сиденье со спинкой", "Задняя амортизация на неровной дороге", "Дополнительный багажник"],
    summary: "Широкое сиденье со спинкой и мягкая подвеска: удобно весь день в седле.",
    color: "Зелёный с оранжевым",
    specs: { rangeKm: 80, batteryAh: 45, voltage: 60, maxSpeedKmh: 60, motorW: null, loadKg: null },
    specNote: "Модель 2026 года с двойным сиденьем. Заявленный пробег с одной АКБ — до 80 км. В версии под выкуп с двумя АКБ 60 В / 45 А·ч — до 160 км. Для этой версии в объявлении указаны двигатель 1 500 Вт и вес 77,7 кг.",
    rent: { offered: true, day: 850, week: 4900, month: 18000, deposit: null },
    buyout: {
      week: 8050,
      weeks: 26,
      batteryIncluded: true,
      batteryLabel: "2 × 60 В / 45 А·ч",
      rangeKm: 160,
      motorW: 1500,
      requirements: [],
    },
    photos: [
      photo("u2pro-01", "Wenbox U2 Pro, вид спереди", "Wenbox U2 Pro"),
      photo("u2pro-02", "Wenbox U2 Pro на дорожке, вид спереди"),
      photo("u2pro-03", "Wenbox U2 Pro, вид сбоку"),
      photo("u2pro-04", "Wenbox U2 Pro, вид сбоку сзади"),
      photo("u2pro-05", "Wenbox U2 Pro, вид сзади"),
      photo("u2pro-06", "Wenbox U2 Pro: спинка и задний амортизатор"),
      photo("u2pro-07", "Wenbox U2 Pro: боковая панель"),
      photo("u2pro-08", "Wenbox U2 Pro: рама и подножка"),
      photo("u2pro-09", "Wenbox U2 Pro, вид сверху"),
      photo("u2pro-10", "Wenbox U2 Pro: сиденье со спинкой"),
      photo("u2pro-11", "Wenbox U2 Pro: руль и дисплей"),
    ],
  },
  {
    slug: "strong-gs350",
    name: "Strong 350Z (U7 Pro)",
    manufacturer: "Strong",
    tagline: "Широкие колёса и выбор комплектации",
    description: "Модель для доставки с широкими колёсами и дисковыми тормозами. Можно взять байк под свой аккумулятор или арендовать комплектацию с одной или двумя батареями под свой график.",
    advantages: ["Комплектации без АКБ, с одной или двумя АКБ", "Широкие колёса", "Дисковые тормоза"],
    summary: "Электровелосипед для доставки: мотор 2 000 Вт, дисковые тормоза и широкие колёса.",
    color: "Синий с оранжевым",
    specs: { rangeKm: 110, batteryAh: null, voltage: null, maxSpeedKmh: 80, motorW: 2000, loadKg: null },
    batteryNote: "0, 1 или 2 АКБ",
    specNote: "Запас хода 90–110 км и скорость до 60–80 км/ч заявлены продавцом. Дальность зависит от комплектации.",
    rent: { offered: true, day: null, week: strongBase.week, month: null, deposit: null, weeklyPackages: [strongBase, strongWithOneBattery, strongWithTwoBatteries] },
    buyout: { ...strongBase, weeks: 26, batteryIncluded: false, requirements: ["Паспорт РФ и гражданство Российской Федерации", "Отсутствие исполнительных производств и задолженностей у ФССП", "Отсутствие в чёрных списках продавца"] },
    additionalBuyouts: [
      { ...strongWithOneBattery, rangeKm: 90, noDeposit: true },
      strongWithTwoBatteries,
    ],
    photos: [
      photo("gs350-01", "Strong 350Z, вид спереди", "Strong 350Z"),
      photo("gs350-02", "Strong 350Z, вид сбоку"),
      photo("gs350-03", "Strong 350Z, вид сзади сбоку"),
      photo("gs350-04", "Strong 350Z, вид сзади"),
      photo("gs350-05", "Strong 350Z: боковая панель и колесо"),
      photo("gs350-06", "Strong 350Z: сиденье"),
      photo("gs350-07", "Strong 350Z: дисплей и руль"),
      photo("gs350-08", "Strong 350Z: замок зажигания и USB-разъём"),
    ],
  },
  {
    slug: "wenbox-u7",
    name: "Wenbox U7",
    manufacturer: "Wenbox",
    tagline: "Байк для доставки с выбором аккумулятора",
    description: "Доступен в аренду без батареи или с одной АКБ 60 В / 55 А·ч. При оформлении выкупа велосипед переходит в собственность после 26 еженедельных платежей.",
    advantages: ["Выбор комплектации с АКБ или без неё", "До 110 км с АКБ 60 В · 55 А·ч", "Фиксированный недельный платёж"],
    summary: "Электровелосипед для доставки. Доступен без аккумулятора или с одной АКБ 60 В / 55 А·ч.",
    color: "Без АКБ или с одной АКБ",
    batteryNote: "Без АКБ или 60 В / 55 А·ч",
    specNote: "До 110 км с аккумулятором 60 В / 55 А·ч по данным объявления. Без АКБ батарея в комплект не входит.",
    specs: { rangeKm: null, batteryAh: null, voltage: null, maxSpeedKmh: 80, motorW: 2000, loadKg: null },
    rent: { offered: true, day: null, week: u7Base.week, month: null, deposit: null, weeklyPackages: [u7Base, u7WithBattery] },
    buyout: { ...u7Base, weeks: 26, batteryIncluded: false, requirements: [] },
    additionalBuyouts: [{ ...u7WithBattery, rangeKm: 110, requirements: [
      "Паспорт РФ с регистрацией в Санкт-Петербурге",
      "Гражданство РФ",
    ] }],
    photos: [
      photo("u7-06", "Wenbox U7, вид сбоку слева"),
      photo("u7-01", "Wenbox U7, вид спереди сбоку", "Wenbox U7"),
      photo("u7-02", "Wenbox U7, вид сзади сбоку"),
      photo("u7-03", "Wenbox U7, вид сбоку справа"),
      photo("u7-04", "Wenbox U7, передняя фара и колесо"),
      photo("u7-05", "Wenbox U7, вид спереди слева"),
    ],
  },
];

export const bikeBySlug = (slug: string) => bikes.find((b) => b.slug === slug);

/** Только подтверждённые тарифы, без подстановки цен выкупа в аренду. */
export const minRentWeek = Math.min(...bikes.flatMap((b) => b.rent.offered && b.rent.week !== null ? [b.rent.week] : []));
export const buyoutBikes = bikes.filter((b) => b.buyout);
// Для аренды показываем и модели, тариф которых пока не опубликован.
export const rentBikes = bikes.filter((b) => b.rent.offered);

/** Не превращает отсутствующие данные в характеристики с нулевыми значениями. */
export function bikeSpecRows(bike: Bike) {
  const s = bike.specs;
  const rows: { label: string; value: string }[] = [];
  if (s.rangeKm !== null) rows.push({ label: "Запас хода", value: `до ${s.rangeKm} км` });
  if (bike.batteryNote) rows.push({ label: "Аккумулятор", value: bike.batteryNote });
  else if (s.voltage !== null && s.batteryAh !== null) rows.push({ label: "Аккумулятор", value: `${s.voltage} В · ${s.batteryAh} А·ч` });
  if (s.maxSpeedKmh !== null) rows.push({ label: "Скорость", value: `до ${s.maxSpeedKmh} км/ч` });
  if (s.motorW !== null) rows.push({ label: "Мотор", value: `${s.motorW.toLocaleString("ru-RU")} Вт` });
  if (s.loadKg !== null) rows.push({ label: "Нагрузка", value: `до ${s.loadKg} кг` });
  return rows;
}

export function bikeHighlights(bike: Bike) {
  return bikeSpecRows(bike)
    .filter(row => ["Аккумулятор", "Скорость", "Запас хода"].includes(row.label))
    .sort((a, b) => ["Аккумулятор", "Скорость", "Запас хода"].indexOf(a.label) - ["Аккумулятор", "Скорость", "Запас хода"].indexOf(b.label))
    .map(row => `${row.label} ${row.value}`)
    .join(" / ");
}

export function bikePackages(bike: Bike, mode: "rent" | "buyout") {
  if (mode === "buyout") {
    const offer = bike.buyout;
    return offer ? [
      { batteryLabel: offer.batteryLabel ?? "Без аккумулятора", week: offer.week },
      ...bike.additionalBuyouts ?? [],
    ] : [];
  }

  if (!bike.rent.offered) return [];
  const { voltage, batteryAh } = bike.specs;
  return bike.rent.weeklyPackages ?? [{
    batteryLabel: voltage != null && batteryAh != null ? `1 АКБ · ${voltage} В / ${batteryAh} А·ч` : "Уточнить комплектацию",
    week: bike.rent.week,
  }];
}
