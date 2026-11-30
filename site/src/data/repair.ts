/** Услуги и цены из объявления о ремонте, предоставленного заказчиком. */
export interface RepairService {
  name: string;
  price: number | null;
  from?: true;
}

export interface RepairGroup {
  title: string;
  items: RepairService[];
}

export const repairMinimum = 500;

export const repairGroups: RepairGroup[] = [
  {
    title: "Электрика и электрооборудование",
    items: [
      { name: "Диагностика", price: 500, from: true },
      { name: "Пайка проводов", price: 1000 },
      { name: "Перепайка датчиков Холла", price: 2500, from: true },
      { name: "Замена провода мотор-колеса", price: 3500, from: true },
      { name: "Замена контроллера", price: 2500 },
      { name: "Настройка Far Driver", price: 10000 },
      { name: "Замена ручки газа", price: 2000 },
      { name: "Замена двигателя", price: 4500, from: true },
      { name: "Замена дисплея", price: 1200 },
      { name: "Установка сигнализации", price: 900 },
      { name: "Замена реле поворотников", price: 1000 },
      { name: "Замена фары", price: 1000 },
      { name: "Замена передних поворотников", price: 1000 },
      { name: "Замена задних поворотников", price: 2500 },
      { name: "Замена замка зажигания", price: 3000, from: true },
      { name: "Замена концевиков", price: 1000 },
      { name: "Замена понижающего преобразователя", price: 1000 },
      { name: "Ремонт двигателя", price: null },
      { name: "Ремонт мотор-колеса", price: null },
      { name: "Ремонт контроллера", price: null },
      { name: "Ремонт аккумулятора", price: null },
      { name: "Замена аккумулятора", price: null },
      { name: "Замена платы", price: null },
      { name: "Ремонт фары и подсветки", price: null },
      { name: "Гидроизоляция", price: null },
    ],
  },
  {
    title: "Тормозная система",
    items: [
      { name: "Замена тормозных колодок", price: 600 },
      { name: "Прокачка тормозной системы", price: 1500 },
      { name: "Замена суппорта", price: 2000 },
      { name: "Замена переднего тормозного диска", price: 1000 },
      { name: "Замена заднего тормозного диска", price: 2000 },
    ],
  },
  {
    title: "Колёса и подвеска",
    items: [
      { name: "Замена передней шины", price: 1500 },
      { name: "Замена задней шины", price: 2000, from: true },
      { name: "Замена передних подшипников", price: 1500 },
      { name: "Замена задних подшипников", price: 5500, from: true },
      { name: "Замена рулевых подшипников", price: 4000 },
      { name: "Рихтовка диска мотор-колеса", price: 1000, from: true },
      { name: "Замена передних амортизаторов", price: 1250 },
      { name: "Замена задних амортизаторов", price: 1750 },
      { name: "Замена вентиля шины", price: 1000 },
      { name: "Ремонт камеры и покрышки", price: null },
      { name: "Замена камеры", price: null },
    ],
  },
  {
    title: "Другие работы",
    items: [
      { name: "Замена траверсы в сборе", price: 4000 },
      { name: "Замена руля", price: 4500 },
      { name: "Замена маятника", price: 4000 },
      { name: "Установка пластиковых подножек", price: 1000 },
      { name: "Установка металлических подножек", price: 1000 },
      { name: "Замена крыла", price: 600 },
      { name: "Подтяжка руля", price: 1000 },
      { name: "Замена дуг", price: 2000 },
      { name: "Замена пластика", price: 700, from: true },
      { name: "Ремонт корпуса", price: null },
      { name: "Ремонт подножек", price: null },
      { name: "Ремонт крыла", price: null },
    ],
  },
];
