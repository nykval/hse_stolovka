export const campuses = [
  {
    id: "myasn20",
    title: "Мясницкая, 20",
    address: "ул. Мясницкая, 20",
    directions: "Спуститесь из холла на подвальный этаж. Столовая справа.",
    source: "https://www.hse.ru/buildinghse/dining/myasn20",
  },
  {
    id: "pokrov11",
    title: "Покровский бульвар, 11",
    address: "Покровский бульвар, 11, корпус N",
    directions: "Северный атриум, первый этаж корпуса N.",
    source: "https://www.hse.ru/buildinghse/dining/pokrov11",
  },
  {
    id: "myasn11",
    title: "Мясницкая, 11",
    address: "ул. Мясницкая, 11",
    directions:
      "От главного входа поверните налево и поднимитесь на второй этаж.",
    source: "https://www.hse.ru/buildinghse/dining/myasn11",
  },
  {
    id: "stbasm",
    title: "Старая Басманная, 21/4",
    address: "ул. Старая Басманная, 21/4, стр. 6",
    directions:
      "Строение 6, корпус Л, второй этаж. Из корпуса А ведёт переход.",
    source: "https://www.hse.ru/buildinghse/dining/stbasm",
  },
  {
    id: "tallin",
    title: "Таллинская, 34",
    address: "ул. Таллинская, 34",
    directions:
      "У главного входа поверните налево. Спуститесь на цокольный этаж и пройдите прямо.",
    source: "https://www.hse.ru/buildinghse/dining/tallin",
  },
  {
    id: "shabolovka26-28",
    title: "Шаболовская 26-28",
    address: "ул. Шаболовка, 26-28",
    directions: "Кафетерий — д. 26, стр. 4. Столовая — д. 28/11, стр. 2.",
    source: "https://www.hse.ru/buildinghse/dining",
  },
];
export const defaultCampus = campuses[0];
export function findCampus(id: unknown) {
  return campuses.find((campus) => campus.id === id);
}
