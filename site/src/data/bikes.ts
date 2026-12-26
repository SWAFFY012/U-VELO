/**
 * Тарифы обновлены 16 декабря 2026 года. Характеристики из скриншотов объявлений Авито, переданных в ноябре 2026 года.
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

export interface RentalPackage {
  week: number;
  day: number;
  twoWeeks: number;
  month: number;
  batteryLabel: string;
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
  rent: { offered: boolean; week: number | null; deposit: number | null; weeklyPackages?: RentalPackage[] };
  buyout?: { week: number; weeks: number; batteryIncluded: boolean; batteryLabel?: string; rangeKm?: number; motorW?: number; requirements: string[]; noDeposit?: boolean };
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

function packages(ah: 45 | 55, prices: [number, number]) {
  return prices.map((week, i) => ({
    week, batteryLabel: `${i + 1} АКБ · 60 В / ${ah} А·ч`,
  }));
}

const weeklyRent: RentalPackage[] = [
  { batteryLabel: "Без АКБ", day: 500, week: 3500, twoWeeks: 6300, month: 12000 },
  { batteryLabel: "1 АКБ · 60 В / 45 А·ч", day: 750, week: 4900, twoWeeks: 9100, month: 18000 },
  { batteryLabel: "1 АКБ · 60 В / 55 А·ч", day: 850, week: 5600, twoWeeks: 10500, month: 21000 },
  { batteryLabel: "2 АКБ · 60 В / 45 А·ч", day: 950, week: 6300, twoWeeks: 11900, month: 24000 },
  { batteryLabel: "2 АКБ · 60 В / 55 А·ч", day: 1050, week: 7000, twoWeeks: 13300, month: 27000 },
];

function tariffs(buy: { week: number; batteryLabel: string }[], rent?: RentalPackage[]) {
  const [base, ...additionalBuyouts] = buy;
  return {
    rent: {
      offered: !!rent, week: rent?.[0].week ?? null, deposit: null,
      weeklyPackages: rent,
    },
    buyout: { ...base, weeks: 26, batteryIncluded: true, requirements: [] as string[] },
    additionalBuyouts,
  };
}

const u2Tariffs = tariffs([...packages(45, [6300, 7700]), ...packages(55, [7000, 9800])], weeklyRent);
const buyoutOnly = tariffs(packages(55, [7350, 10150]));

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
    batteryNote: "1 или 2 АКБ · 60 В / 45 или 55 А·ч",
    specs: { rangeKm: 80, batteryAh: null, voltage: 60, maxSpeedKmh: 60, motorW: null, loadKg: null },
    specNote: "Модель 2026 года. В описаниях указано до 80 км с одной АКБ и до 160 км с двумя АКБ 60 В / 45 А·ч.",
    ...u2Tariffs,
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
    batteryNote: "1 или 2 АКБ · 60 В / 45 или 55 А·ч",
    specs: { rangeKm: 80, batteryAh: null, voltage: 60, maxSpeedKmh: 60, motorW: null, loadKg: null },
    ...u2Tariffs,
    buyout: { ...u2Tariffs.buyout, motorW: 1500 },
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
    description: "Модель для доставки с широкими колёсами и дисковыми тормозами. Только под выкуп с одной или двумя АКБ 60 В / 55 А·ч.",
    advantages: ["Одна или две АКБ", "Широкие колёса", "Дисковые тормоза"],
    summary: "Электровелосипед для доставки: мотор 2 000 Вт, дисковые тормоза и широкие колёса.",
    color: "Синий с оранжевым",
    specs: { rangeKm: 110, batteryAh: null, voltage: null, maxSpeedKmh: 80, motorW: 2000, loadKg: null },
    batteryNote: "1 или 2 АКБ · 60 В / 55 А·ч",
    specNote: "Запас хода 90–110 км и скорость до 60–80 км/ч заявлены продавцом. Дальность зависит от комплектации.",
    ...buyoutOnly,
    buyout: { ...buyoutOnly.buyout, rangeKm: 90, noDeposit: true, requirements: ["Паспорт РФ и гражданство Российской Федерации", "Отсутствие исполнительных производств и задолженностей у ФССП", "Отсутствие в чёрных списках продавца"] },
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
    description: "Только под выкуп с одной или двумя АКБ 60 В / 55 А·ч. При оформлении выкупа велосипед переходит в собственность после 26 еженедельных платежей.",
    advantages: ["Одна или две АКБ", "До 110 км с АКБ 60 В · 55 А·ч", "Фиксированный недельный платёж"],
    summary: "Электровелосипед для доставки. Только под выкуп с одной или двумя АКБ 60 В / 55 А·ч.",
    color: "1 или 2 АКБ",
    batteryNote: "1 или 2 АКБ · 60 В / 55 А·ч",
    specNote: "До 110 км с аккумулятором 60 В / 55 А·ч по данным объявления.",
    specs: { rangeKm: null, batteryAh: null, voltage: null, maxSpeedKmh: 80, motorW: 2000, loadKg: null },
    ...buyoutOnly,
    buyout: { ...buyoutOnly.buyout, rangeKm: 110, requirements: ["Паспорт РФ с любой пропиской", "Гражданство РФ"] },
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
