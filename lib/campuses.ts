const generatedPhotoCredit = "Сгенерировано по фотографиям столовой";

export const defaultCampus = {
  id: "myasn20",
  title: "Мясницкая, 20",
  address: "ул. Мясницкая, 20",
  coordinates: [55.761553, 37.633428],
  hours: ["09:00–20:00", "10:00–18:00"],
  photoDirectory: "myasn20/interior",
  photoCredit: generatedPhotoCredit,
  photos: [
    "Обеденный зал с колоннами",
    "Столик у колонны",
    "Буфет с витриной",
    "Линия раздачи",
    "Светильники над центральным проходом",
  ],
  directions: "Спуститесь из холла на подвальный этаж. Столовая справа.",
  source: "https://www.hse.ru/buildinghse/dining/myasn20",
};

export const campuses = [
  {
    id: "shabolovka26-28",
    title: "Шаболовская 26-28",
    address: "ул. Шаболовка, 26, стр. 4",
    coordinates: [55.720236, 37.608038],
    hours: ["09:00–20:00", "09:00–18:00"],
    photoDirectory: "shabolovka26-28/interior",
    photoCredit: generatedPhotoCredit,
    photos: [
      "Общий вид обеденного зала",
      "Места у окон",
      "Лестница на верхний уровень",
      "Круглый стол в нижнем зале",
      "Вид на зал с верхнего уровня",
    ],
    directions: "Кафетерий на первом этаже строения 4.",
    source: "https://www.hse.ru/buildinghse/dining/shabolovka26",
  },
  {
    id: "pokrov11",
    title: "Покровский бульвар, 11",
    address: "Покровский бульвар, 11, корпус N",
    coordinates: [55.754510, 37.649217],
    hours: ["08:30–21:00", "09:00–18:00"],
    photoDirectory: "pokrov11/interior",
    photoCredit: generatedPhotoCredit,
    photos: [
      "Общий вид обеденного зала",
      "Касса столовой",
      "Общий стол в атриуме",
      "Места у панорамных окон",
      "Столики у оливкового дерева",
    ],
    directions: "Северный атриум, первый этаж корпуса N.",
    source: "https://www.hse.ru/buildinghse/dining/pokrov11",
  },
  defaultCampus,
  {
    id: "myasn11",
    title: "Мясницкая, 11",
    address: "ул. Мясницкая, 11",
    coordinates: [55.761578, 37.632493],
    hours: ["09:00–20:00", null],
    photoDirectory: "myasn11/interior",
    photoCredit: generatedPhotoCredit,
    photos: [
      "Обеденный зал у окон",
      "Диваны вдоль окон",
      "Круглые столы в зале",
      "Горячие блюда на раздаче",
      "Витрина с салатами",
    ],
    directions:
      "От главного входа поверните налево и поднимитесь на второй этаж.",
    source: "https://www.hse.ru/buildinghse/dining/myasn11",
  },
  {
    id: "stbasm",
    title: "Старая Басманная, 21/4",
    address: "ул. Старая Басманная, 21/4, стр. 6",
    coordinates: [55.767606, 37.663145],
    hours: ["09:00–20:00", "09:00–18:00"],
    photoDirectory: "stbasm/interior",
    photoCredit: generatedPhotoCredit,
    photos: [
      "Зал с жёлтыми столами",
      "Столики у расписной стены",
      "Ряды столов в обеденном зале",
      "Линия раздачи горячих блюд",
      "Порционные салаты на раздаче",
    ],
    directions:
      "Строение 6, корпус Л, второй этаж. Из корпуса А ведёт переход.",
    source: "https://www.hse.ru/buildinghse/dining/stbasm",
  },
  {
    id: "tallin",
    title: "Таллинская, 34",
    address: "ул. Таллинская, 34",
    coordinates: [55.803214, 37.410019],
    hours: ["08:45–19:00", "09:00–17:00"],
    photoDirectory: "tallin/interior",
    photoCredit: generatedPhotoCredit,
    photos: [
      "Общий вид линии раздачи",
      "Стойка с напитками и подносами",
      "Выпечка на верхней полке",
      "Горячие блюда под стеклом",
      "Тарелки с овощными салатами",
    ],
    directions:
      "У главного входа поверните налево. Спуститесь на цокольный этаж и пройдите прямо.",
    source: "https://www.hse.ru/buildinghse/dining/tallin",
  },
];
export function findCampus(id: unknown) {
  return campuses.find((campus) => campus.id === id);
}
