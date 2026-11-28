// Каталог для автономного запуска. Источники: data/menu.json и lib/menu.ts.
var PeremenaCatalog = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // catalogue.js
  var catalogue_exports = {};
  __export(catalogue_exports, {
    campuses: () => campuses,
    catalogForDay: () => catalogForDay,
    cellsFullMessage: () => cellsFullMessage,
    choosePickupCode: () => choosePickupCode,
    dateForMenu: () => dateForMenu,
    dateText: () => dateText,
    dayForDate: () => dayForDate,
    defaultCampus: () => defaultCampus,
    describeLine: () => describeLine,
    featured: () => featured,
    findCampus: () => findCampus,
    firstFreeCell: () => firstFreeCell,
    formatNutrient: () => formatNutrient,
    heroPhotos: () => heroPhotos,
    labels: () => labels,
    lineKey: () => lineKey,
    maxOrdersPerSlot: () => maxOrdersPerSlot,
    menu: () => menu_default,
    menuDatesForCampus: () => menuDatesForCampus,
    mobileHeroPhotos: () => mobileHeroPhotos,
    orderCodesFullMessage: () => orderCodesFullMessage,
    orderProgress: () => orderProgress,
    photos: () => photos,
    pickupCellCount: () => pickupCellCount,
    readyAfter: () => readyAfter,
    slotLimitMessage: () => slotLimitMessage,
    slotStart: () => slotStart,
    slots: () => slots,
    statusNames: () => statusNames
  });

  // data/menu.json
  var menu_default = {
    categories: [
      {
        id: "breakfast",
        name: "Завтраки"
      },
      {
        id: "salads",
        name: "Салаты и закуски"
      },
      {
        id: "soups",
        name: "Супы"
      },
      {
        id: "mains",
        name: "Горячее"
      },
      {
        id: "sides",
        name: "Гарниры"
      },
      {
        id: "drinks",
        name: "Напитки"
      },
      {
        id: "bread",
        name: "Хлеб"
      }
    ],
    days: [
      {
        date: "2026-11-23",
        weekday: "Понедельник",
        items: [
          {
            id: "blinchik-s-myasom",
            name: "Блинчик с мясом",
            weight: "65",
            unit: "г",
            price: 90,
            category: "breakfast",
            ingredients: "блины с мясом с/м, масло растительное, масло сливочное",
            nutrition: {
              protein: 3.87,
              fat: 25.63,
              carbs: 11.93
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "bliny-s-vishney",
            name: "Блины с вишней",
            weight: "120",
            unit: "г",
            price: 96,
            category: "breakfast",
            ingredients: "блины с вишней с/м, масло растительное, сахарная пудра",
            nutrition: {
              protein: 5.08,
              fat: 8.04,
              carbs: 46.68
            },
            allergens: []
          },
          {
            id: "bliny-s-tvorogom",
            name: "Блины с творогом",
            weight: "120",
            unit: "г",
            price: 96,
            category: "breakfast",
            ingredients: "блины с творогом с/м, масло растительное, сахарная пудра",
            nutrition: {
              protein: 8.75,
              fat: 10,
              carbs: 22.25
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "zapekanka-tvorozhnaya-s-kuragoy",
            name: "Запеканка творожная с курагой",
            weight: "130",
            unit: "г",
            price: 140,
            category: "breakfast",
            ingredients: "творог 9%, курага, молоко 3,2%, сахар, яйцо, масло сливочное, крахмал кукурузный, крупа манная, сухари панировочные, сахарная пудра, соль, ванилин, сметанный продукт 20%",
            nutrition: {
              protein: 22.28,
              fat: 15.11,
              carbs: 31.81
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен"
            ]
          },
          {
            id: "kasha-ovsyanaya-na-vode-s-yagodami",
            name: "Каша овсяная на воде с ягодами",
            weight: "200",
            unit: "г",
            price: 54,
            category: "breakfast",
            ingredients: "крупа геркулес, ягодная смесь с/м, сахар, соль",
            nutrition: {
              protein: 3.74,
              fat: 1.8,
              carbs: 26.28
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "kasha-risovaya-molochnaya",
            name: "Каша рисовая молочная",
            weight: "200",
            unit: "г",
            price: 60,
            category: "breakfast",
            ingredients: "молоко 3,2%, круглозёрный рис, сахар, масло сливочное, соль",
            nutrition: {
              protein: 5.3,
              fat: 6.98,
              carbs: 44.1
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "kesadilya-s-vetchinoy-syrom-pomidorami",
            name: "Кесадилья с ветчиной, сыром, помидорами",
            weight: "170",
            unit: "г",
            price: 175,
            category: "breakfast",
            ingredients: "пшеничная тортилья, 73 г, ветчина, помидоры свежие, сыр, кетчуп томат, майонез, масло растительное",
            nutrition: {
              protein: 15.86,
              fat: 29.14,
              carbs: 40.15
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "konvertik-iz-lavasha-s-syrom-i-zelenyu",
            name: "Конвертик из лаваша с сыром и зеленью",
            weight: "120",
            unit: "г",
            price: 150,
            category: "breakfast",
            ingredients: "лаваш армянский, сыр, яйцо куриное, масло растительное, петрушка зелень, укроп зелень, молотый чёрный перец, соль",
            nutrition: {
              protein: 20.05,
              fat: 26.27,
              carbs: 29.48
            },
            allergens: [
              "Молоко",
              "Яйца"
            ]
          },
          {
            id: "omlet-naturalnyy",
            name: "Омлет натуральный",
            weight: "150",
            unit: "г",
            price: 78,
            category: "breakfast",
            ingredients: "яйцо, молоко 3,2%, масло растительное, соль",
            nutrition: {
              protein: 15.78,
              fat: 19.16,
              carbs: 4.11
            },
            allergens: [
              "Молоко",
              "Яйца"
            ]
          },
          {
            id: "pitstsa-domashnyaya",
            name: "Пицца «Домашняя»",
            weight: "130",
            unit: "г",
            price: 150,
            category: "breakfast",
            ingredients: "основа для пиццы с/м, ветчина, майонез, сыр моцарелла, кетчуп томат, перец свежий болгарский",
            nutrition: {
              protein: 6.32,
              fat: 16.82,
              carbs: 25.18
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "pitstsa-pepperoni",
            name: "Пицца «Пепперони»",
            weight: "130",
            unit: "г",
            price: 150,
            category: "breakfast",
            ingredients: "основа для пиццы с/м, кетчуп томат, сыр моцарелла, колбаса с/к салями",
            nutrition: {
              protein: 7.14,
              fat: 11.83,
              carbs: 27.12
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "sosiska-v-lavashe",
            name: "Сосиска в лаваше",
            weight: "130",
            unit: "г",
            price: 125,
            category: "breakfast",
            ingredients: "сосиски молочные, лаваш армянский, сыр, яйцо, масло растительное, кетчуп томат, майонез, соль",
            nutrition: {
              protein: 17.03,
              fat: 40.66,
              carbs: 20.84
            },
            allergens: [
              "Молоко",
              "Яйца"
            ]
          },
          {
            id: "sosiska-zharenaya",
            name: "Сосиска жареная",
            weight: "60",
            unit: "г",
            price: 70,
            category: "breakfast",
            ingredients: "сосиски молочные, масло растительное",
            nutrition: {
              protein: 7.48,
              fat: 22.04,
              carbs: 0
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "stripsy-kurinye",
            name: "Стрипсы куриные",
            weight: "110",
            unit: "г",
            price: 180,
            category: "breakfast",
            ingredients: "стрипсы куриные вес., масло фритюрное",
            nutrition: {
              protein: 17.08,
              fat: 20.52,
              carbs: 17.08
            },
            allergens: []
          },
          {
            id: "syrnik-tvorozhnyy-s-sakharnoy-pudroy",
            name: "Сырник творожный с сахарной пудрой",
            weight: "60",
            unit: "г",
            price: 80,
            category: "breakfast",
            ingredients: "творог 9%, творожный продукт 9%, мука пшеничная, сахар, крупа манная, масло растительное, яйцо, ванилин, сахарная пудра, соль",
            nutrition: {
              protein: 10.78,
              fat: 7,
              carbs: 14.99
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен"
            ]
          },
          {
            id: "tost-krok-madam",
            name: "Тост «Крок-мадам»",
            weight: "180",
            unit: "г",
            price: 220,
            category: "breakfast",
            ingredients: "хлеб харрис 0,47, яйцо куриное, ветчина, сыр, кетчуп томат, майонез",
            nutrition: {
              protein: 22.45,
              fat: 27.14,
              carbs: 41.71
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен"
            ]
          },
          {
            id: "tost-s-vetchinoy-i-syrom",
            name: "Тост с ветчиной и сыром",
            weight: "160",
            unit: "г",
            price: 160,
            category: "breakfast",
            ingredients: "хлеб харрис 0,47, ветчина, сыр, майонез, кетчуп томат",
            nutrition: {
              protein: 19.18,
              fat: 26.03,
              carbs: 39.63
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "khot-dog-datskiy",
            name: "Хот-дог датский",
            weight: "166",
            unit: "г",
            price: 240,
            category: "breakfast",
            ingredients: "сосиски куриные, багет для датского хот-дога, кетчуп томат, майонез, резаные маринованные огурцы, соус горчичный, лук жареный сушеный",
            nutrition: {
              protein: 17.68,
              fat: 22.13,
              carbs: 36.64
            },
            allergens: [
              "Глютен",
              "Горчица"
            ]
          },
          {
            id: "yaichnitsa-glazunya",
            name: "Яичница-глазунья",
            weight: "46",
            unit: "г",
            price: 30,
            category: "breakfast",
            ingredients: "яйцо, масло растительное",
            nutrition: {
              protein: 6.61,
              fat: 9.72,
              carbs: 0.36
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "yaytso-otvarnoe",
            name: "Яйцо отварное",
            weight: "52",
            unit: "г",
            price: 30,
            category: "breakfast",
            ingredients: "яйцо, соль",
            nutrition: {
              protein: 6.6,
              fat: 5.72,
              carbs: 0.36
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "kefir-razlivnoy",
            name: "Кефир разливной",
            weight: "200",
            unit: "мл",
            price: 48,
            category: "breakfast",
            ingredients: "кефир 3,2%",
            nutrition: {
              protein: 6,
              fat: 6.4,
              carbs: 8
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "salat-grecheskiy-s-syrom-brynza",
            name: "Салат «Греческий» с сыром брынза",
            weight: "100",
            unit: "г",
            price: 110,
            category: "salads",
            ingredients: "помидоры свежие, сыр сиртаки, свежие огурцы, перец свежий болгарский, салат айсберг, масло растительное, маслины, лук красный очищенный, соус соевый, соль, петрушка зелень, чеснок очищенный, приправа орегано, приправа прованские травы",
            nutrition: {
              protein: 2.04,
              fat: 11.77,
              carbs: 3.33
            },
            allergens: [
              "Молоко",
              "Соя"
            ]
          },
          {
            id: "ruletiki-iz-vetchiny-s-syrom",
            name: "Рулетики из ветчины с сыром",
            weight: "100",
            unit: "г",
            price: 120,
            category: "salads",
            ingredients: "ветчина, майонез, сыр, яйцо, чеснок очищенный",
            nutrition: {
              protein: 13.19,
              fat: 24.07,
              carbs: 0.98
            },
            allergens: [
              "Молоко",
              "Яйца"
            ]
          },
          {
            id: "salat-vitaminnyy",
            name: "Салат «Витаминный»",
            weight: "100",
            unit: "г",
            price: 75,
            category: "salads",
            ingredients: "капуста белокочанная очищенная, морковь очищенная, масло растительное, лимон свежий, сахар, соль, укроп зелень",
            nutrition: {
              protein: 1.54,
              fat: 10.09,
              carbs: 8.12
            },
            allergens: []
          },
          {
            id: "salat-duet-s-krabovymi-palochkami",
            name: "Салат «Дуэт» с крабовыми палочками",
            weight: "100",
            unit: "г",
            price: 105,
            category: "salads",
            ingredients: "свежие огурцы, крабовые палочки, салат китайский, майонез, яйцо, соль",
            nutrition: {
              protein: 3.4,
              fat: 12.13,
              carbs: 4.43
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "salat-iz-daykona-s-ogurtsom",
            name: "Салат из дайкона с огурцом",
            weight: "100",
            unit: "г",
            price: 80,
            category: "salads",
            ingredients: "дайкон, свежие огурцы, масло растительное, соевый соус, специи",
            nutrition: {
              protein: 1.19,
              fat: 11.78,
              carbs: 4.56
            },
            allergens: [
              "Соя"
            ]
          },
          {
            id: "salat-osenniy-motiv",
            name: "Салат «Осенний мотив»",
            weight: "100",
            unit: "г",
            price: 85,
            category: "salads",
            ingredients: "капуста, ветчина, огурец свежий, майонез, соль",
            nutrition: {
              protein: 3.53,
              fat: 10.11,
              carbs: 4.61
            },
            allergens: []
          },
          {
            id: "sup-delikatesnyy-s-kuritsey",
            name: "Суп «Деликатесный» с курицей",
            weight: "250",
            unit: "г",
            price: 95,
            category: "soups",
            ingredients: "картофель очищенный, куриное филе, морковь очищенная, яйцо, лук репчатый очищенный, горошек зеленый с/м, куриный суповой набор, молоко 3,2%, соль, масло растительное, бульон куриный, петрушка зелень, лавровый лист, чёрный перец горошком, душистый перец горошком",
            nutrition: {
              protein: 13.4,
              fat: 4.63,
              carbs: 16.07
            },
            allergens: [
              "Молоко",
              "Яйца"
            ]
          },
          {
            id: "sup-pyure-ovoshchnoy",
            name: "Суп-пюре овощной",
            weight: "250",
            unit: "г",
            price: 90,
            category: "soups",
            ingredients: "картофель очищенный, молоко 3,2%, морковь очищенная, сливки 22%, капуста брокколи с/м, капуста цветная с/м, лук репчатый очищенный, сельдерей (стебли) зелень, масло растительное, соль, бульон овощной, молотый чёрный перец",
            nutrition: {
              protein: 3.2,
              fat: 6.72,
              carbs: 15.2
            },
            allergens: [
              "Молоко",
              "Сельдерей"
            ]
          },
          {
            id: "shchi-boyarskie-s-gribami",
            name: "Щи Боярские с грибами",
            weight: "250",
            unit: "г",
            price: 90,
            category: "soups",
            ingredients: "капуста белокочанная очищенная, картофель очищенный, грибы шампиньоны с/м, морковь очищенная, лук репчатый очищенный, томат-паста, масло растительное, бульон грибной, соль, петрушка зелень, чеснок очищенный, чёрный перец горошком, молотый чёрный перец",
            nutrition: {
              protein: 2.88,
              fat: 3.5,
              carbs: 16.5
            },
            allergens: []
          },
          {
            id: "kotleta-kurinaya-gnezdyshko",
            name: "Котлета куриная «Гнездышко»",
            weight: "100",
            unit: "г",
            price: 175,
            category: "mains",
            ingredients: "филе куриное, хлеб, молоко, ветчина, сыр, майонез, лук репчатый, соль, специи, масло растительное",
            nutrition: {
              protein: 11.74,
              fat: 20.14,
              carbs: 6.97
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "mintay-zharenyy-v-sukharyakh-panko",
            name: "Минтай жареный в сухарях панко",
            weight: "100",
            unit: "г",
            price: 210,
            category: "mains",
            ingredients: "филе минтая, масло растительное, сухари панко, яйцо, мука пшеничная, молоко 3,2%, соль, молотый чёрный перец",
            nutrition: {
              protein: 22.11,
              fat: 13.34,
              carbs: 10.45
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен",
              "Рыба"
            ]
          },
          {
            id: "plov-s-tykvoy-i-ovoshchami",
            name: "Плов с тыквой и овощами",
            weight: "250",
            unit: "г",
            price: 120,
            category: "mains",
            ingredients: "рис, морковь, тыква, лук, овощная смесь, масло растительное, соль, специи",
            nutrition: {
              protein: 6.45,
              fat: 13,
              carbs: 59.42
            },
            allergens: []
          },
          {
            id: "podzharka-iz-svininy",
            name: "Поджарка из свинины",
            weight: "75/50",
            unit: "г",
            price: 180,
            category: "mains",
            ingredients: "свинина без кости, лук репчатый очищенный, масло растительное, морковь очищенная, томат-паста, мука пшеничная, соль, бульон овощной, сахар, чеснок очищенный, молотый чёрный перец, чёрный перец горошком, лавровый лист",
            nutrition: {
              protein: 19.7,
              fat: 33.51,
              carbs: 7.95
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "svinina-po-frantsuzski",
            name: "Свинина по-французски",
            weight: "100",
            unit: "г",
            price: 190,
            category: "mains",
            ingredients: "свинина без кости, помидоры свежие, масло растительное, майонез, сыр, лук репчатый очищенный, мука пшеничная, соль, паприка, молотый чёрный перец",
            nutrition: {
              protein: 18.77,
              fat: 32.97,
              carbs: 4.89
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "file-indeyki-otvarnoe",
            name: "Филе индейки отварное",
            weight: "100",
            unit: "г",
            price: 240,
            category: "mains",
            ingredients: "индейка филе, лук репчатый очищенный, морковь очищенная, соль, бульон куриный",
            nutrition: {
              protein: 32.31,
              fat: 2.12,
              carbs: 0.94
            },
            allergens: []
          },
          {
            id: "file-kurinoe-zapechennoe-s-ovoshchnym-zhyulenom",
            name: "Филе куриное, запеченное с овощным жюльеном",
            weight: "100",
            unit: "г",
            price: 190,
            category: "mains",
            ingredients: "филе куриное, мука, овощная смесь, майонез, сыр, соль, специи",
            nutrition: {
              protein: 23.23,
              fat: 17.41,
              carbs: 6.62
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "makarony-otvarnye-s-sousom-pesto",
            name: "Макароны отварные с соусом «Песто»",
            weight: "150",
            unit: "г",
            price: 60,
            category: "sides",
            ingredients: "макароны, масло растительное, петрушка зелень, соль, укроп зелень, лимон свежий, чеснок очищенный, приправа базилик, молотый чёрный перец",
            nutrition: {
              protein: 7.02,
              fat: 11.19,
              carbs: 49.64
            },
            allergens: []
          },
          {
            id: "ovoshchi-na-paru-trio",
            name: "Овощи на пару «Трио»",
            weight: "150",
            unit: "г",
            price: 144,
            category: "sides",
            ingredients: "капуста брокколи с/м, капуста цветная с/м, фасоль стручковая с/м, масло растительное, соус соевый, соль, петрушка зелень, укроп зелень, чеснок очищенный",
            nutrition: {
              protein: 4.33,
              fat: 10.72,
              carbs: 7.73
            },
            allergens: [
              "Соя"
            ]
          },
          {
            id: "ris-otvarnoy",
            name: "Рис отварной",
            weight: "150",
            unit: "г",
            price: 60,
            category: "sides",
            ingredients: "пропаренный рис, масло растительное, соль",
            nutrition: {
              protein: 4.54,
              fat: 5.64,
              carbs: 46.16
            },
            allergens: []
          },
          {
            id: "kompot-iz-sukhofruktov",
            name: "Компот из сухофруктов",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "компотная смесь из сухофруктов, сахар, лимонная кислота",
            nutrition: {
              protein: 0.56,
              fat: 0.08,
              carbs: 24.26
            },
            allergens: []
          },
          {
            id: "kompot-iz-yablok-s-karkade",
            name: "Компот из яблок с каркаде",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "свежие яблоки, сахар, чай каркаде",
            nutrition: {
              protein: 0.1,
              fat: 0.1,
              carbs: 22.46
            },
            allergens: []
          },
          {
            id: "chay-v-assortimente",
            name: "Чай в ассортименте",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "питьевая вода, сахар порционный, 5 г, пакетированный чай в ассортименте, 2 г",
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            allergens: []
          },
          {
            id: "wheat-bread",
            name: "Хлеб пшеничный",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб белый",
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "rye-bread",
            name: "Хлеб ржаной",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб черный",
            nutrition: {
              protein: 1.32,
              fat: 0.22,
              carbs: 8.2
            },
            allergens: [
              "Глютен"
            ]
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-vitaminnyy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shchi-boyarskie-s-gribami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-kurinaya-gnezdyshko",
                  "plov-s-tykvoy-i-ovoshchami"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "ris-otvarnoy"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-sukhofruktov",
                  "kompot-iz-yablok-s-karkade",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-vitaminnyy",
                  "salat-iz-daykona-s-ogurtsom",
                  "salat-osenniy-motiv"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "sup-delikatesnyy-s-kuritsey",
                  "sup-pyure-ovoshchnoy",
                  "shchi-boyarskie-s-gribami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-kurinaya-gnezdyshko",
                  "mintay-zharenyy-v-sukharyakh-panko",
                  "plov-s-tykvoy-i-ovoshchami",
                  "podzharka-iz-svininy",
                  "file-kurinoe-zapechennoe-s-ovoshchnym-zhyulenom"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "makarony-otvarnye-s-sousom-pesto",
                  "ris-otvarnoy"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-sukhofruktov",
                  "kompot-iz-yablok-s-karkade",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-24",
        weekday: "Вторник",
        items: [
          {
            id: "ruletiki-iz-lavasha-s-syrom",
            name: "Рулетики из лаваша с сыром",
            weight: "100",
            unit: "г",
            price: 120,
            category: "salads",
            ingredients: "лаваш армянский, майонез, сыр, яйцо, зелень, масло растительное, соль, чеснок",
            nutrition: {
              protein: 5.29,
              fat: 25.94,
              carbs: 19.01
            },
            allergens: [
              "Молоко",
              "Яйца"
            ]
          },
          {
            id: "salat-iz-zapechennoy-svekly-s-ogurtsom",
            name: "Салат из запеченной свеклы с огурцом",
            weight: "100",
            unit: "г",
            price: 80,
            category: "salads",
            ingredients: "свекла очищенная, свежие огурцы, масло растительное, салат китайский, лук красный очищенный, мед, петрушка зелень, укроп зелень, соль, лимон свежий, чеснок очищенный, паприка, молотый чёрный перец",
            nutrition: {
              protein: 1.48,
              fat: 11.12,
              carbs: 8.21
            },
            allergens: []
          },
          {
            id: "salat-iz-kinoa-s-pomidorami",
            name: "Салат из киноа с помидорами",
            weight: "100",
            unit: "г",
            price: 100,
            category: "salads",
            ingredients: "помидоры свежие, свежие огурцы, масло растительное, крупа киноа, перец свежий болгарский, соус соевый, соль, петрушка зелень, чеснок очищенный, приправа орегано, приправа прованские травы",
            nutrition: {
              protein: 2.24,
              fat: 13.15,
              carbs: 9.98
            },
            allergens: [
              "Соя"
            ]
          },
          {
            id: "salat-tsezar-s-kuritsey",
            name: "Салат «Цезарь» с курицей",
            weight: "100",
            unit: "г",
            price: 130,
            category: "salads",
            ingredients: "куриное филе, салат китайский, салат айсберг, томат черри, майонез, хлеб белый, сыр пармезан, соус соевый, масло растительное, соль, паприка, чеснок очищенный, лимон свежий, молотый чёрный перец",
            nutrition: {
              protein: 8.48,
              fat: 13.11,
              carbs: 6.14
            },
            allergens: [
              "Молоко",
              "Глютен",
              "Соя"
            ]
          },
          {
            id: "bulon-govyazhiy-s-zelenyu-i-grenkami",
            name: "Бульон говяжий с зеленью и гренками",
            weight: "250",
            unit: "г",
            price: 72,
            category: "soups",
            ingredients: "говядина суповой набор с/м, хлеб белый, лук репчатый очищенный, морковь очищенная, укроп зелень, соль, бульон овощной, масло растительное, паприка, лавровый лист, чёрный перец горошком, чеснок очищенный",
            nutrition: {
              protein: 8.56,
              fat: 3.81,
              carbs: 20.01
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "minestrone-s-fasolyu",
            name: "Минестроне с фасолью",
            weight: "250",
            unit: "г",
            price: 90,
            category: "soups",
            ingredients: "картофель, лук, фасоль стручковая, фасоль красная, томат-паста, морковь, масло растительное",
            nutrition: {
              protein: 6.42,
              fat: 15.82,
              carbs: 22.83
            },
            allergens: []
          },
          {
            id: "sup-kharcho-s-govyadinoy",
            name: "Суп-харчо с говядиной",
            weight: "250",
            unit: "г",
            price: 140,
            category: "soups",
            ingredients: "лук репчатый очищенный, говядина без кости, пропаренный рис, томат-паста, соус ткемали, масло растительное, сахар, чеснок очищенный, бульон говяжий, кинза зелень, морковь очищенная, соль, паприка, чёрный перец горошком",
            nutrition: {
              protein: 8.65,
              fat: 6.67,
              carbs: 23.73
            },
            allergens: []
          },
          {
            id: "tefteli-myasnye-v-tomatnom-souse",
            name: "Тефтели мясные в томатном соусе",
            weight: "90/30",
            unit: "г",
            price: 175,
            category: "mains",
            ingredients: "свинина без кости, куриная шаурма, лук, морковь, томат-паста, мука, масло растительное, рис, соль, сахар",
            nutrition: {
              protein: 14.38,
              fat: 26.46,
              carbs: 14.68
            },
            allergens: []
          },
          {
            id: "buzhenina-pripushchennaya-s-ovoshchami",
            name: "Буженина припущенная с овощами",
            weight: "100",
            unit: "г",
            price: 210,
            category: "mains",
            ingredients: "свинина шея, смесь овощная с/м, масло растительное, соль, горчица, чеснок очищенный, бульон овощной, молотый чёрный перец",
            nutrition: {
              protein: 14.96,
              fat: 37.08,
              carbs: 2.04
            },
            allergens: [
              "Горчица"
            ]
          },
          {
            id: "yazyk-otvarnoy",
            name: "Язык отварной",
            weight: "80",
            unit: "г",
            price: 216,
            category: "mains",
            ingredients: "говяжий язык, лук репчатый очищенный, морковь очищенная, соль, чёрный перец горошком, молотый чёрный перец, лавровый лист",
            nutrition: {
              protein: 21.86,
              fat: 16.47,
              carbs: 3.5
            },
            allergens: []
          },
          {
            id: "kuritsa-v-smetannom-souse-s-pesto",
            name: "Курица в сметанном соусе с песто",
            weight: "75/50",
            unit: "г",
            price: 200,
            category: "mains",
            ingredients: "куриное филе, помидоры, масло растительное, молоко, соль, сливки, петрушка, мука, укроп, перец черный, лимон, бульон овощной, сахар, чеснок, базилик, сметана",
            nutrition: {
              protein: 26.3,
              fat: 15.81,
              carbs: 2.76
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "kotleta-kamchatskaya",
            name: "Котлета «Камчатская»",
            weight: "90",
            unit: "г",
            price: 175,
            category: "mains",
            ingredients: "крабовые палочки, филе минтая, яйцо, мука, сыр, сухари панировочные, зелень, лук, масло растительное",
            nutrition: {
              protein: 11.02,
              fat: 12.06,
              carbs: 15.64
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен",
              "Рыба"
            ]
          },
          {
            id: "kartofelnye-draniki",
            name: "Картофельные драники",
            weight: "180",
            unit: "г",
            price: 96,
            category: "mains",
            ingredients: "картофель, мука, масло растительное, лук, соль, чеснок, перец",
            nutrition: {
              protein: 7.56,
              fat: 18.29,
              carbs: 43.45
            },
            allergens: []
          },
          {
            id: "file-indeyki-zapechennoe-s-gribami",
            name: "Филе индейки, запеченное с грибами",
            weight: "100",
            unit: "г",
            price: 210,
            category: "mains",
            ingredients: "индейка филе, грибы шампиньоны с/м, лук репчатый очищенный, сыр, майонез, мука пшеничная, масло растительное, соль, молотый чёрный перец, приправа чеснок сушеный, бульон грибной",
            nutrition: {
              protein: 20.45,
              fat: 17.4,
              carbs: 9.93
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "grechka-otvarnaya",
            name: "Гречка отварная",
            weight: "150",
            unit: "г",
            price: 60,
            category: "sides",
            ingredients: "крупа гречневая, масло растительное, соль",
            nutrition: {
              protein: 9.07,
              fat: 7.36,
              carbs: 44.92
            },
            allergens: []
          },
          {
            id: "kartofelnoe-pyure",
            name: "Картофельное пюре",
            weight: "150",
            unit: "г",
            price: 75,
            category: "sides",
            ingredients: "картофель очищенный, молоко 3,2%, масло сливочное, соль",
            nutrition: {
              protein: 3.94,
              fat: 5.04,
              carbs: 27.29
            },
            allergens: [
              "Молоко"
            ]
          },
          {
            id: "kapusta-brokkoli-na-paru",
            name: "Капуста брокколи на пару",
            weight: "150",
            unit: "г",
            price: 120,
            category: "sides",
            ingredients: "капуста брокколи, соль, масло растительное",
            nutrition: {
              protein: 3.74,
              fat: 2.76,
              carbs: 6.9
            },
            allergens: []
          },
          {
            id: "kompot-iz-klubniki",
            name: "Компот из клубники",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "клубника с/м, сахар, лимонная кислота",
            nutrition: {
              protein: 0.4,
              fat: 0.06,
              carbs: 21.5
            },
            allergens: []
          },
          {
            id: "napitok-iz-tsitrusovykh",
            name: "Напиток из цитрусовых",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "сахар, апельсин свежий, лимон свежий, лимонная кислота",
            nutrition: {
              protein: 0.3,
              fat: 0.06,
              carbs: 27.14
            },
            allergens: []
          },
          {
            id: "chay-v-assortimente",
            name: "Чай в ассортименте",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "питьевая вода, сахар порционный, 5 г, пакетированный чай в ассортименте, 2 г",
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            allergens: []
          },
          {
            id: "wheat-bread",
            name: "Хлеб пшеничный",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб белый",
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "rye-bread",
            name: "Хлеб ржаной",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб черный",
            nutrition: {
              protein: 1.32,
              fat: 0.22,
              carbs: 8.2
            },
            allergens: [
              "Глютен"
            ]
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-zapechennoy-svekly-s-ogurtsom"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "bulon-govyazhiy-s-zelenyu-i-grenkami",
                  "minestrone-s-fasolyu"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "tefteli-myasnye-v-tomatnom-souse",
                  "kartofelnye-draniki"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-otvarnaya"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-klubniki",
                  "napitok-iz-tsitrusovykh",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-zapechennoy-svekly-s-ogurtsom",
                  "salat-iz-kinoa-s-pomidorami",
                  "salat-tsezar-s-kuritsey"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "bulon-govyazhiy-s-zelenyu-i-grenkami",
                  "minestrone-s-fasolyu",
                  "sup-kharcho-s-govyadinoy"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "tefteli-myasnye-v-tomatnom-souse",
                  "kuritsa-v-smetannom-souse-s-pesto",
                  "kotleta-kamchatskaya",
                  "kartofelnye-draniki",
                  "file-indeyki-zapechennoe-s-gribami"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-otvarnaya",
                  "kartofelnoe-pyure",
                  "kapusta-brokkoli-na-paru"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-klubniki",
                  "napitok-iz-tsitrusovykh",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-25",
        weekday: "Среда",
        items: [
          {
            id: "salat-iz-kvashenoy-kapusty-s-zelenym-lukom",
            name: "Салат из квашеной капусты с зеленым луком",
            weight: "100",
            unit: "г",
            price: 75,
            category: "salads",
            ingredients: "капуста квашеная, масло растительное, сахар, лук зеленый",
            nutrition: {
              protein: 1.63,
              fat: 8.42,
              carbs: 3.59
            },
            allergens: []
          },
          {
            id: "salat-grecheskiy-s-syrom-brynza",
            name: "Салат «Греческий» с сыром брынза",
            weight: "100",
            unit: "г",
            price: 110,
            category: "salads",
            ingredients: "помидоры свежие, сыр сиртаки, свежие огурцы, перец свежий болгарский, салат айсберг, масло растительное, маслины, лук красный очищенный, соус соевый, соль, петрушка зелень, чеснок очищенный, приправа орегано, приправа прованские травы",
            nutrition: {
              protein: 2.04,
              fat: 11.77,
              carbs: 3.33
            },
            allergens: [
              "Молоко",
              "Соя"
            ]
          },
          {
            id: "salat-krabovyy",
            name: "Салат «Крабовый»",
            weight: "100",
            unit: "г",
            price: 105,
            category: "salads",
            ingredients: "крабовые палочки, майонез, свежие огурцы, яйцо, консервированная кукуруза, пропаренный рис, соль, укроп зелень",
            nutrition: {
              protein: 4.21,
              fat: 12.36,
              carbs: 10.78
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "salat-berlinskiy-s-vetchinoy",
            name: "Салат «Берлинский» с ветчиной",
            weight: "100",
            unit: "г",
            price: 105,
            category: "salads",
            ingredients: "картофель, ветчина, огурец свежий, салат китайский, майонез, яйцо, зелень, соль",
            nutrition: {
              protein: 4.58,
              fat: 12.9,
              carbs: 5.03
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "ruletiki-iz-vetchiny-s-syrom",
            name: "Рулетики из ветчины с сыром",
            weight: "100",
            unit: "г",
            price: 120,
            category: "salads",
            ingredients: "ветчина, майонез, сыр, яйцо, чеснок очищенный",
            nutrition: {
              protein: 13.19,
              fat: 24.07,
              carbs: 0.98
            },
            allergens: [
              "Молоко",
              "Яйца"
            ]
          },
          {
            id: "bulon-kurinyy-s-zelenyu-i-grenkami",
            name: "Бульон куриный с зеленью и гренками",
            weight: "250",
            unit: "г",
            price: 72,
            category: "soups",
            ingredients: "хлеб белый, куриный суповой набор, лук репчатый очищенный, морковь очищенная, соль, бульон куриный, масло растительное, укроп зелень, паприка, лавровый лист, чёрный перец горошком, чеснок очищенный",
            nutrition: {
              protein: 7.21,
              fat: 3.91,
              carbs: 20.06
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "sup-gorokhovyy-s-kopchenostyami",
            name: "Суп гороховый с копченостями",
            weight: "250",
            unit: "г",
            price: 105,
            category: "soups",
            ingredients: "картофель очищенный, горох колотый, бекон с/к, морковь очищенная, лук репчатый очищенный, масло растительное, петрушка зелень, соль, лавровый лист, молотый чёрный перец",
            nutrition: {
              protein: 9.68,
              fat: 11.43,
              carbs: 22.45
            },
            allergens: []
          },
          {
            id: "sup-pyure-iz-tykvy-i-tsvetnoy-kapusty-postnyy",
            name: "Суп-пюре из тыквы и цветной капусты постный",
            weight: "250",
            unit: "г",
            price: 95,
            category: "soups",
            ingredients: "тыква очищенная, капуста цветная с/м, морковь очищенная, масло растительное, лук репчатый очищенный, бульон овощной, соль, приправа карри, молотый чёрный перец, чеснок очищенный",
            nutrition: {
              protein: 1.98,
              fat: 15.13,
              carbs: 8.15
            },
            allergens: []
          },
          {
            id: "gorbusha-zapechennaya-s-ovoshchami-i-syrom",
            name: "Горбуша запеченная с овощами и сыром",
            weight: "100",
            unit: "г",
            price: 204,
            category: "mains",
            ingredients: "филе горбуши, смесь овощная с/м, масло растительное, соус соевый, сыр, мука пшеничная, молоко 3,2%, соль, масло сливочное, молотый чёрный перец, сахар",
            nutrition: {
              protein: 22.6,
              fat: 16.63,
              carbs: 5.92
            },
            allergens: [
              "Молоко",
              "Глютен",
              "Рыба",
              "Соя"
            ]
          },
          {
            id: "zharkoe-iz-kartofelya-s-gribami",
            name: "Жаркое из картофеля с грибами",
            weight: "250",
            unit: "г",
            price: 160,
            category: "mains",
            ingredients: "картофель очищенный, грибы шампиньоны с/м, морковь, лук репчатый очищенный, масло растительное, томат-паста, соль, бульон овощной, петрушка зелень, бульон грибной, молотый чёрный перец, чёрный перец горошком",
            nutrition: {
              protein: 5.27,
              fat: 13.37,
              carbs: 42.4
            },
            allergens: []
          },
          {
            id: "kotleta-poltavskaya",
            name: "Котлета «Полтавская»",
            weight: "90",
            unit: "г",
            price: 175,
            category: "mains",
            ingredients: "свинина без кости, куриное филе, куриное бедро без кости, молоко 3,2%, хлеб белый, масло растительное, сухари панировочные, соль, чеснок очищенный, молотый чёрный перец",
            nutrition: {
              protein: 16.66,
              fat: 18.79,
              carbs: 12.59
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "pechen-govyazhya-po-stroganovski",
            name: "Печень говяжья по-строгановски",
            weight: "75/50",
            unit: "г",
            price: 155,
            category: "mains",
            ingredients: "говяжья печень, молоко 3,2%, масло растительное, лук репчатый очищенный, масло сливочное, мука пшеничная, соус соевый, соль, сахар, молотый чёрный перец, лавровый лист, сметанный продукт 20%",
            nutrition: {
              protein: 23.01,
              fat: 20.59,
              carbs: 12.44
            },
            allergens: [
              "Молоко",
              "Глютен",
              "Соя"
            ]
          },
          {
            id: "steyk-iz-svininy-na-grile",
            name: "Стейк из свинины на гриле",
            weight: "100",
            unit: "г",
            price: 190,
            category: "mains",
            ingredients: "свинина без кости, масло растительное, соус соевый, приправа для мяса, розмарин, соль, чеснок очищенный, молотый чёрный перец",
            nutrition: {
              protein: 24.09,
              fat: 32.58,
              carbs: 1
            },
            allergens: [
              "Соя"
            ]
          },
          {
            id: "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom",
            name: "Филе куриное, запеченное с ветчиной под сыром",
            weight: "100",
            unit: "г",
            price: 190,
            category: "mains",
            ingredients: "куриное филе, ветчина, масло растительное, майонез, сыр, мука пшеничная, соль, молотый чёрный перец",
            nutrition: {
              protein: 24.68,
              fat: 22.52,
              carbs: 4.31
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "file-kurinoe-otvarnoe-s-ovoshchami",
            name: "Филе куриное отварное с овощами",
            weight: "100",
            unit: "г",
            price: 180,
            category: "mains",
            ingredients: "куриное филе, смесь овощная с/м, масло растительное, соль, петрушка зелень, паприка, молотый чёрный перец",
            nutrition: {
              protein: 24.83,
              fat: 11.1,
              carbs: 2.13
            },
            allergens: []
          },
          {
            id: "mintay-pod-marinadom",
            name: "Минтай под маринадом",
            weight: "100",
            unit: "г",
            price: 210,
            category: "mains",
            ingredients: "минтай, лук, морковь, масло растительное, томат-паста, мука, сельдерей, соль, чеснок, перец, лавровый лист, гвоздика",
            nutrition: {
              protein: 15.34,
              fat: 14.76,
              carbs: 10.19
            },
            allergens: [
              "Рыба",
              "Сельдерей"
            ]
          },
          {
            id: "kapusta-tushenaya",
            name: "Капуста тушеная",
            weight: "150",
            unit: "г",
            price: 70,
            category: "sides",
            ingredients: "капуста белокочанная очищенная, лук репчатый очищенный, морковь очищенная, масло растительное, томат-паста, сахар, соль, лавровый лист, чёрный перец горошком",
            nutrition: {
              protein: 3.15,
              fat: 11.6,
              carbs: 12.35
            },
            allergens: []
          },
          {
            id: "zapechennyy-kartofel-bebi",
            name: "Запечённый картофель бэби",
            weight: "150",
            unit: "г",
            price: 70,
            category: "sides",
            ingredients: "картофель мини (бэби), масло растительное, соль, укроп зелень, чеснок, паприка, молотый чёрный перец, розмарин",
            nutrition: {
              protein: 4.17,
              fat: 10.94,
              carbs: 33.22
            },
            allergens: []
          },
          {
            id: "ptitim-otvarnoy",
            name: "Птитим отварной",
            weight: "150",
            unit: "г",
            price: 50,
            category: "sides",
            ingredients: "картофель очищенный, баклажаны свежие, морковь очищенная, лук репчатый очищенный, масло растительное, перец с/м, томат-паста, соль, чеснок очищенный, овощной бульон, кинза зелень, чёрный перец горошком",
            nutrition: {
              protein: 9.75,
              fat: 6.12,
              carbs: 52.5
            },
            allergens: []
          },
          {
            id: "kompot-iz-yablok",
            name: "Компот из яблок",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "свежие яблоки, сахар, лимонная кислота",
            nutrition: {
              protein: 0.14,
              fat: 0.14,
              carbs: 23.42
            },
            allergens: []
          },
          {
            id: "napitok-iz-plodov-shipovnika",
            name: "Напиток из плодов шиповника",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "сахар, шиповник",
            nutrition: {
              protein: 0.52,
              fat: 0.2,
              carbs: 22.24
            },
            allergens: []
          },
          {
            id: "chay-v-assortimente",
            name: "Чай в ассортименте",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "питьевая вода, сахар порционный, 5 г, пакетированный чай в ассортименте, 2 г",
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            allergens: []
          },
          {
            id: "wheat-bread",
            name: "Хлеб пшеничный",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб белый",
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "rye-bread",
            name: "Хлеб ржаной",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб черный",
            nutrition: {
              protein: 1.32,
              fat: 0.22,
              carbs: 8.2
            },
            allergens: [
              "Глютен"
            ]
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-kvashenoy-kapusty-s-zelenym-lukom"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "bulon-kurinyy-s-zelenyu-i-grenkami",
                  "sup-pyure-iz-tykvy-i-tsvetnoy-kapusty-postnyy"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "zharkoe-iz-kartofelya-s-gribami",
                  "kotleta-poltavskaya"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "ptitim-otvarnoy"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yablok",
                  "napitok-iz-plodov-shipovnika",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-kvashenoy-kapusty-s-zelenym-lukom",
                  "salat-grecheskiy-s-syrom-brynza",
                  "salat-krabovyy",
                  "salat-berlinskiy-s-vetchinoy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "bulon-kurinyy-s-zelenyu-i-grenkami",
                  "sup-gorokhovyy-s-kopchenostyami",
                  "sup-pyure-iz-tykvy-i-tsvetnoy-kapusty-postnyy"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "zharkoe-iz-kartofelya-s-gribami",
                  "kotleta-poltavskaya",
                  "pechen-govyazhya-po-stroganovski",
                  "steyk-iz-svininy-na-grile",
                  "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom",
                  "mintay-pod-marinadom"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "kapusta-tushenaya",
                  "ptitim-otvarnoy"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yablok",
                  "napitok-iz-plodov-shipovnika",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-26",
        weekday: "Четверг",
        items: [
          {
            id: "salat-s-kuritsey-fasolyu-i-gribami",
            name: "Салат с курицей, фасолью и грибами",
            weight: "100",
            unit: "г",
            price: 135,
            category: "salads",
            ingredients: "фасоль, филе куриное, шампиньоны, лук, огурцы маринованные, майонез, морковь, масло растительное, соль, специи",
            nutrition: {
              protein: 7.53,
              fat: 13.2,
              carbs: 8.42
            },
            allergens: []
          },
          {
            id: "salat-iz-daykona-s-morkovyu-i-zelenym-lukom",
            name: "Салат из дайкона с морковью и зеленым луком",
            weight: "100",
            unit: "г",
            price: 75,
            category: "salads",
            ingredients: "дайкон, морковь, масло растительное, лук зеленый, соевый соус",
            nutrition: {
              protein: 1.59,
              fat: 7.89,
              carbs: 7.32
            },
            allergens: [
              "Соя"
            ]
          },
          {
            id: "salat-seld-pod-shuboy",
            name: "Салат «Сельдь под шубой»",
            weight: "100",
            unit: "г",
            price: 110,
            category: "salads",
            ingredients: "свекла очищенная, картофель очищенный, майонез, филе слабосолёной сельди, морковь очищенная, яйцо, лук репчатый очищенный, соль",
            nutrition: {
              protein: 4.96,
              fat: 17.62,
              carbs: 7.56
            },
            allergens: [
              "Яйца",
              "Рыба"
            ]
          },
          {
            id: "salat-vitaminnyy-miks",
            name: "Салат «Витаминный микс»",
            weight: "100",
            unit: "г",
            price: 75,
            category: "salads",
            ingredients: "морковь, сельдерей, яблоко, ананас, масло растительное, соевый соус, лимон, соль, перец",
            nutrition: {
              protein: 0.86,
              fat: 11.84,
              carbs: 8.15
            },
            allergens: [
              "Соя",
              "Сельдерей"
            ]
          },
          {
            id: "bulon-govyazhiy-s-zelenyu-i-grenkami",
            name: "Бульон говяжий с зеленью и гренками",
            weight: "250",
            unit: "г",
            price: 72,
            category: "soups",
            ingredients: "говядина суповой набор с/м, хлеб белый, лук репчатый очищенный, морковь очищенная, укроп зелень, соль, бульон овощной, масло растительное, паприка, лавровый лист, чёрный перец горошком, чеснок очищенный",
            nutrition: {
              protein: 8.56,
              fat: 3.81,
              carbs: 20.01
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "ukha-norvezhskaya-s-gorbushey",
            name: "Уха «Норвежская» с горбушей",
            weight: "250",
            unit: "г",
            price: 110,
            category: "soups",
            ingredients: "картофель очищенный, морковь очищенная, филе горбуши, томаты кубик с/м, сливки 22%, масло растительное, перец с/м, сельдерей (стебли) зелень, лук репчатый очищенный, соль, бульон рыбный, петрушка зелень, молотый чёрный перец",
            nutrition: {
              protein: 6.55,
              fat: 2.05,
              carbs: 17.25
            },
            allergens: [
              "Молоко",
              "Рыба",
              "Сельдерей"
            ]
          },
          {
            id: "shchi-zelenye-so-shpinatom-i-kuritsey",
            name: "Щи зеленые со шпинатом и курицей",
            weight: "250",
            unit: "г",
            price: 95,
            category: "soups",
            ingredients: "картофель очищенный, шпинат с/м, куриные окорочка на кости, масло растительное, яйцо, морковь очищенная, лук репчатый очищенный, соль, бульон куриный, петрушка зелень, укроп зелень, лимонная кислота, душистый перец горошком, чёрный перец горошком, лавровый лист",
            nutrition: {
              protein: 12.72,
              fat: 22.17,
              carbs: 11.85
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "lapsha-soba-s-ovoshchami",
            name: "Лапша соба с овощами",
            weight: "200",
            unit: "г",
            price: 120,
            category: "soups",
            ingredients: "лапша гречневая, соус терияки, лук репчатый очищенный, морковь очищенная, масло растительное, перец свежий болгарский, фасоль стручковая с/м, соль, чеснок очищенный, кунжут, бульон овощной, имбирь корень, молотый чёрный перец",
            nutrition: {
              protein: 9.9,
              fat: 21.14,
              carbs: 56.68
            },
            allergens: [
              "Кунжут"
            ]
          },
          {
            id: "kotleta-po-milanski",
            name: "Котлета по-милански",
            weight: "90",
            unit: "г",
            price: 150,
            category: "mains",
            ingredients: "свинина без кости, куриное филе, куриное бедро без кости, лук репчатый очищенный, сухари панировочные, хлеб белый, масло растительное, яйцо, молоко 3,2%, соль, молотый чёрный перец, приправа базилик, приправа орегано, приправа чеснок сушеный",
            nutrition: {
              protein: 16.72,
              fat: 18.02,
              carbs: 6.74
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен"
            ]
          },
          {
            id: "mintay-zapechennyy-s-brokkoli-i-syrom",
            name: "Минтай запеченный с брокколи и сыром",
            weight: "100",
            unit: "г",
            price: 197,
            category: "mains",
            ingredients: "филе минтая, капуста брокколи с/м, масло растительное, сыр, молоко 3,2%, мука пшеничная, соль, масло сливочное, молотый чёрный перец, сахар",
            nutrition: {
              protein: 17.41,
              fat: 13.96,
              carbs: 5.46
            },
            allergens: [
              "Молоко",
              "Глютен",
              "Рыба"
            ]
          },
          {
            id: "svinina-po-kitayski",
            name: "Свинина по-китайски",
            weight: "50/75",
            unit: "г",
            price: 180,
            category: "mains",
            ingredients: "свинина без кости, грибы шампиньоны, масло растительное, лук репчатый очищенный, морковь очищенная, перец свежий болгарский, соус соевый, салат китайский, горошек зеленый с/м, крахмал картофельный, имбирь корень, чеснок очищенный, соль, бульон овощной, лук зеленый, кунжут, молотый чёрный перец",
            nutrition: {
              protein: 15,
              fat: 31.19,
              carbs: 10.36
            },
            allergens: [
              "Соя",
              "Кунжут"
            ]
          },
          {
            id: "file-kurinoe-v-klyare",
            name: "Филе куриное в кляре",
            weight: "100",
            unit: "г",
            price: 180,
            category: "mains",
            ingredients: "куриное филе, мука пшеничная, молоко 3,2%, масло фритюрное, яйцо, масло растительное, соль, молотый чёрный перец",
            nutrition: {
              protein: 24.8,
              fat: 16.16,
              carbs: 15.55
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен"
            ]
          },
          {
            id: "yazyk-otvarnoy",
            name: "Язык отварной",
            weight: "80",
            unit: "г",
            price: 216,
            category: "mains",
            ingredients: "говяжий язык, лук репчатый очищенный, морковь очищенная, соль, чёрный перец горошком, молотый чёрный перец, лавровый лист",
            nutrition: {
              protein: 21.86,
              fat: 16.47,
              carbs: 3.5
            },
            allergens: []
          },
          {
            id: "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom",
            name: "Филе куриное, запеченное с ветчиной под сыром",
            weight: "100",
            unit: "г",
            price: 190,
            category: "mains",
            ingredients: "куриное филе, ветчина, масло растительное, майонез, сыр, мука пшеничная, соль, молотый чёрный перец",
            nutrition: {
              protein: 24.68,
              fat: 22.52,
              carbs: 4.31
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "kabachki-zharenye-s-pertsem-i-pomidorami",
            name: "Кабачки жареные с перцем и помидорами",
            weight: "150",
            unit: "г",
            price: 130,
            category: "sides",
            ingredients: "кабачки свежие, масло растительное, лук репчатый очищенный, морковь очищенная, помидоры свежие, перец свежий болгарский, чеснок очищенный, соль, молотый чёрный перец",
            nutrition: {
              protein: 1.92,
              fat: 16.83,
              carbs: 12.03
            },
            allergens: []
          },
          {
            id: "ris-s-karri",
            name: "Рис с карри",
            weight: "150",
            unit: "г",
            price: 60,
            category: "sides",
            ingredients: "пропаренный рис, масло растительное, приправа карри, соль",
            nutrition: {
              protein: 4.23,
              fat: 10.63,
              carbs: 42.77
            },
            allergens: []
          },
          {
            id: "spagetti-otvarnye",
            name: "Спагетти отварные",
            weight: "150",
            unit: "г",
            price: 70,
            category: "sides",
            ingredients: "макароны спагетти, масло растительное, соль",
            nutrition: {
              protein: 6.3,
              fat: 5.63,
              carbs: 45.36
            },
            allergens: []
          },
          {
            id: "kompot-iz-vishni",
            name: "Компот из вишни",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "вишня с/м, сахар, лимонная кислота",
            nutrition: {
              protein: 0.16,
              fat: 0.04,
              carbs: 22.16
            },
            allergens: []
          },
          {
            id: "kompot-iz-sukhofruktov",
            name: "Компот из сухофруктов",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "компотная смесь из сухофруктов, сахар, лимонная кислота",
            nutrition: {
              protein: 0.56,
              fat: 0.08,
              carbs: 24.26
            },
            allergens: []
          },
          {
            id: "chay-v-assortimente",
            name: "Чай в ассортименте",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "питьевая вода, сахар порционный, 5 г, пакетированный чай в ассортименте, 2 г",
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            allergens: []
          },
          {
            id: "wheat-bread",
            name: "Хлеб пшеничный",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб белый",
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "rye-bread",
            name: "Хлеб ржаной",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб черный",
            nutrition: {
              protein: 1.32,
              fat: 0.22,
              carbs: 8.2
            },
            allergens: [
              "Глютен"
            ]
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-daykona-s-morkovyu-i-zelenym-lukom",
                  "salat-vitaminnyy-miks"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "bulon-govyazhiy-s-zelenyu-i-grenkami",
                  "shchi-zelenye-so-shpinatom-i-kuritsey",
                  "lapsha-soba-s-ovoshchami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-po-milanski"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "ris-s-karri"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-vishni",
                  "kompot-iz-sukhofruktov",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-s-kuritsey-fasolyu-i-gribami",
                  "salat-iz-daykona-s-morkovyu-i-zelenym-lukom",
                  "salat-seld-pod-shuboy",
                  "salat-vitaminnyy-miks"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "bulon-govyazhiy-s-zelenyu-i-grenkami",
                  "ukha-norvezhskaya-s-gorbushey",
                  "shchi-zelenye-so-shpinatom-i-kuritsey",
                  "lapsha-soba-s-ovoshchami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-po-milanski",
                  "mintay-zapechennyy-s-brokkoli-i-syrom",
                  "file-kurinoe-v-klyare",
                  "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "ris-s-karri",
                  "spagetti-otvarnye"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-vishni",
                  "kompot-iz-sukhofruktov",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-27",
        weekday: "Пятница",
        items: [
          {
            id: "achuchuk",
            name: "Салат «Ачучук» с мятой",
            weight: "100",
            unit: "г",
            price: 80,
            category: "salads",
            ingredients: "помидоры свежие, масло растительное, лук красный очищенный, кинза зелень, мята зелень, соль, молотый чёрный перец",
            nutrition: {
              protein: 1.15,
              fat: 10.2,
              carbs: 4.12
            },
            allergens: []
          },
          {
            id: "salat-berlinskiy",
            name: "Салат «Берлинский»",
            weight: "100",
            unit: "г",
            price: 105,
            category: "salads",
            ingredients: "картофель очищенный, ветчина, свежие огурцы, салат китайский, майонез, яйцо, соль, петрушка зелень",
            nutrition: {
              protein: 4.58,
              fat: 12.9,
              carbs: 5.03
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "salat-nesvizhskiy",
            name: "Салат «Несвижский»",
            weight: "100",
            unit: "г",
            price: 96,
            category: "salads",
            ingredients: "свекла очищенная, картофель очищенный, морковь очищенная, филе слабосолёной сельди, майонез, лук репчатый очищенный, соль, петрушка зелень, молотый чёрный перец",
            nutrition: {
              protein: 4.26,
              fat: 13.44,
              carbs: 9.01
            },
            allergens: [
              "Рыба"
            ]
          },
          {
            id: "salat-pokrovskiy",
            name: "Салат «Покровский»",
            weight: "100",
            unit: "г",
            price: 86,
            category: "salads",
            ingredients: "перец свежий болгарский, салат китайский, красная фасоль, масло растительное, соль, петрушка зелень, лимон свежий, чеснок очищенный, паприка, молотый чёрный перец",
            nutrition: {
              protein: 4.9,
              fat: 13.47,
              carbs: 10.68
            },
            allergens: []
          },
          {
            id: "borscht",
            name: "Борщ «Армейский» с говядиной",
            weight: "250",
            unit: "г",
            price: 120,
            category: "soups",
            ingredients: "свекла очищенная, капуста белокочанная очищенная, картофель очищенный, говядина без кости, морковь очищенная, лук репчатый очищенный, перец с/м, масло растительное, томат-паста, сахар, уксус 9%, соль, укроп зелень, чеснок очищенный, бульон говяжий, лавровый лист, молотый чёрный перец, чёрный перец горошком",
            nutrition: {
              protein: 6.83,
              fat: 9.25,
              carbs: 14.88
            },
            allergens: []
          },
          {
            id: "chicken-noodles",
            name: "Бульон куриный с яичной лапшой",
            weight: "250",
            unit: "г",
            price: 75,
            category: "soups",
            ingredients: "куриный суповой набор, лапша яичная, лук репчатый очищенный, морковь очищенная, соль, масло растительное, петрушка зелень, лавровый лист, чёрный перец горошком",
            nutrition: {
              protein: 5.22,
              fat: 3.13,
              carbs: 9.83
            },
            allergens: [
              "Яйца"
            ]
          },
          {
            id: "lentil-soup",
            name: "Суп-пюре из чечевицы с томатами",
            weight: "250",
            unit: "г",
            price: 110,
            category: "soups",
            ingredients: "крупа чечевица, морковь очищенная, помидоры в собственном соку, лук репчатый очищенный, перец с/м, сельдерей (стебли) зелень, масло растительное, соль, сахар, петрушка зелень, чеснок, чёрный перец горошком, лавровый лист",
            nutrition: {
              protein: 8.38,
              fat: 5.6,
              carbs: 23.77
            },
            allergens: [
              "Сельдерей"
            ]
          },
          {
            id: "bedro-kurinoe-otvarnoe",
            name: "Бедро куриное отварное",
            weight: "100",
            unit: "г",
            price: 180,
            category: "mains",
            ingredients: "куриное бедро без кости, соль, укроп зелень, душистый перец горошком, чёрный перец горошком, лавровый лист",
            nutrition: {
              protein: 28.62,
              fat: 15.74,
              carbs: 0.25
            },
            allergens: []
          },
          {
            id: "moscow-cutlet",
            name: "Котлета «Московская»",
            weight: "90",
            unit: "г",
            price: 150,
            category: "mains",
            ingredients: "свинина без кости, куриное филе, хлеб белый, масло растительное, лук репчатый очищенный, сухари панировочные, чеснок очищенный, соль, молотый чёрный перец",
            nutrition: {
              protein: 16.73,
              fat: 16.72,
              carbs: 13.23
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "kotleta-rybnaya-nezhenka-gorbusha-mintay",
            name: "Котлета рыбная «Неженка» (горбуша, минтай)",
            weight: "90",
            unit: "г",
            price: 150,
            category: "mains",
            ingredients: "филе минтая, куриная шаурма б/к, филе горбуши, сыр, хлеб белый, лук репчатый очищенный, масло растительное, сухари панировочные, яйцо, майонез, соль, молотый чёрный перец",
            nutrition: {
              protein: 16.12,
              fat: 17.35,
              carbs: 10.35
            },
            allergens: [
              "Молоко",
              "Яйца",
              "Глютен",
              "Рыба"
            ]
          },
          {
            id: "kurinye-serdechki-v-slivochnom-souse",
            name: "Куриные сердечки в сливочном соусе",
            weight: "75/50",
            unit: "г",
            price: 160,
            category: "mains",
            ingredients: "куриное сердце, лук репчатый очищенный, молоко 3,2%, сливки 22%, масло растительное, мука пшеничная, морковь очищенная, соль, бульон овощной, сахар, молотый чёрный перец, лавровый лист, душистый перец горошком, чёрный перец горошком",
            nutrition: {
              protein: 22.14,
              fat: 21.81,
              carbs: 6.66
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "green-lobio",
            name: "Лобио из зеленой фасоли",
            weight: "250",
            unit: "г",
            price: 150,
            category: "mains",
            ingredients: "фасоль стручковая с/м, морковь очищенная, лук репчатый очищенный, томат-паста, перец с/м, масло растительное, сахар, соль, бульон овощной, приправа хмели-сунели, кинза зелень, чеснок очищенный, молотый чёрный перец",
            nutrition: {
              protein: 6.4,
              fat: 9.6,
              carbs: 19.25
            },
            allergens: []
          },
          {
            id: "turkey-julienne",
            name: "Филе индейки под грибным жюльеном",
            weight: "100",
            unit: "г",
            price: 195,
            category: "mains",
            ingredients: "индейка филе, грибы шампиньоны, масло растительное, сыр, молоко 3,2%, мука пшеничная, лук репчатый очищенный, сливки 22%, соль, масло сливочное, молотый чёрный перец, бульон грибной, сахар",
            nutrition: {
              protein: 22.74,
              fat: 17.25,
              carbs: 5.79
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "dill-potatoes",
            name: "Картофель отварной с зеленью",
            weight: "150",
            unit: "г",
            price: 70,
            category: "sides",
            ingredients: "картофель очищенный, масло растительное, соль, укроп зелень",
            nutrition: {
              protein: 3.51,
              fat: 10.68,
              carbs: 28.44
            },
            allergens: []
          },
          {
            id: "pasta",
            name: "Макароны отварные",
            weight: "150",
            unit: "г",
            price: 60,
            category: "sides",
            ingredients: "макароны, масло растительное, соль",
            nutrition: {
              protein: 7.5,
              fat: 10.74,
              carbs: 54
            },
            allergens: []
          },
          {
            id: "vegetable-saute",
            name: "Соте из овощей",
            weight: "150",
            unit: "г",
            price: 120,
            category: "sides",
            ingredients: "баклажаны свежие, кабачки свежие, морковь очищенная, перец свежий болгарский, лук репчатый очищенный, помидоры свежие, томаты кубик с/м, масло растительное, соль, сахар, петрушка зелень, чеснок очищенный, паприка, молотый чёрный перец",
            nutrition: {
              protein: 2.39,
              fat: 20.48,
              carbs: 13.02
            },
            allergens: []
          },
          {
            id: "apricot-compote",
            name: "Компот из кураги",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "сахар, курага, лимонная кислота",
            nutrition: {
              protein: 0.36,
              fat: 0.12,
              carbs: 29.2
            },
            allergens: []
          },
          {
            id: "kompot-iz-yagodnoy-smesi",
            name: "Компот из ягодной смеси",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "компотная смесь из ягод и фруктов с/м, сахар, лимонная кислота",
            nutrition: {
              protein: 0.2,
              fat: 0.06,
              carbs: 24.3
            },
            allergens: []
          },
          {
            id: "chay-v-assortimente",
            name: "Чай в ассортименте",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "питьевая вода, сахар порционный, 5 г, пакетированный чай в ассортименте, 2 г",
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            allergens: []
          },
          {
            id: "wheat-bread",
            name: "Хлеб пшеничный",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб белый",
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "rye-bread",
            name: "Хлеб ржаной",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб черный",
            nutrition: {
              protein: 1.32,
              fat: 0.22,
              carbs: 8.2
            },
            allergens: [
              "Глютен"
            ]
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-pokrovskiy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "chicken-noodles",
                  "lentil-soup"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "moscow-cutlet",
                  "green-lobio"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "pasta"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "apricot-compote",
                  "kompot-iz-yagodnoy-smesi",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "achuchuk",
                  "salat-berlinskiy",
                  "salat-nesvizhskiy",
                  "salat-pokrovskiy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "borscht",
                  "chicken-noodles",
                  "lentil-soup"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "moscow-cutlet",
                  "kotleta-rybnaya-nezhenka-gorbusha-mintay",
                  "kurinye-serdechki-v-slivochnom-souse",
                  "green-lobio",
                  "turkey-julienne"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "dill-potatoes",
                  "pasta"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "apricot-compote",
                  "kompot-iz-yagodnoy-smesi",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-28",
        weekday: "Суббота",
        items: [
          {
            id: "salat-iz-svekly-s-chernoslivom",
            name: "Салат из свеклы с черносливом",
            weight: "100",
            unit: "г",
            price: 75,
            category: "salads",
            ingredients: "свекла очищенная, чернослив, масло растительное, сахар, соль",
            nutrition: {
              protein: 0.19,
              fat: 0.54,
              carbs: 1.33
            },
            allergens: []
          },
          {
            id: "salat-kubanskiy-ovoshchnoy",
            name: "Салат «Кубанский» овощной",
            weight: "100",
            unit: "г",
            price: 80,
            category: "salads",
            ingredients: "салат китайский, свежие огурцы, помидоры свежие, масло растительное, редис красный, лук зеленый, соль, укроп зелень, чеснок очищенный",
            nutrition: {
              protein: 0.99,
              fat: 10.78,
              carbs: 2.57
            },
            allergens: []
          },
          {
            id: "rassolnik-s-kuritsey",
            name: "Рассольник с курицей",
            weight: "250/10",
            unit: "г",
            price: 84,
            category: "soups",
            ingredients: "картофель очищенный, куриные окорочка на кости, огурцы соленые, лук репчатый очищенный, морковь очищенная, крупа перловая, бульон куриный, соль, укроп зелень, масло растительное, душистый перец горошком, чёрный перец горошком, лавровый лист",
            nutrition: {
              protein: 10.38,
              fat: 5.15,
              carbs: 18.32
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "shchi-iz-svezhey-kapusty",
            name: "Щи из свежей капусты",
            weight: "250",
            unit: "г",
            price: 90,
            category: "soups",
            ingredients: "капуста белокочанная очищенная, картофель очищенный, лук репчатый очищенный, морковь очищенная, масло растительное, томат-паста, бульон овощной, чеснок очищенный, петрушка зелень, соль, лавровый лист, чёрный перец горошком, приправа хмели-сунели",
            nutrition: {
              protein: 2.23,
              fat: 13.45,
              carbs: 12.88
            },
            allergens: []
          },
          {
            id: "bitochek-kurinyy-na-paru",
            name: "Биточек куриный на пару",
            weight: "100",
            unit: "г",
            price: 160,
            category: "mains",
            ingredients: "куриное филе, куриное бедро без кости, хлеб белый, соль, молотый чёрный перец",
            nutrition: {
              protein: 21.77,
              fat: 4.87,
              carbs: 10.74
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "kotleta-myasnaya-osobaya",
            name: "Котлета мясная «Особая»",
            weight: "90",
            unit: "г",
            price: 132,
            category: "mains",
            ingredients: "свинина без кости, куриное филе, куриное бедро без кости, лук репчатый очищенный, молоко 3,2%, хлеб белый, масло растительное, сухари панировочные, соль, молотый чёрный перец",
            nutrition: {
              protein: 16.37,
              fat: 18,
              carbs: 10.9
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "kuritsa-v-slivochnom-souse",
            name: "Курица в сливочном соусе",
            weight: "75/50",
            unit: "г",
            price: 180,
            category: "mains",
            ingredients: "куриное филе, молоко 3,2%, лук репчатый очищенный, сливки 22%, масло растительное, мука пшеничная, соль, приправа для курицы, укроп зелень, бульон овощной, сахар, молотый чёрный перец",
            nutrition: {
              protein: 25.15,
              fat: 15.16,
              carbs: 5.32
            },
            allergens: [
              "Молоко",
              "Глютен"
            ]
          },
          {
            id: "ovoshchnoe-ragu-s-kabachkami",
            name: "Овощное рагу с кабачками",
            weight: "250",
            unit: "г",
            price: 160,
            category: "mains",
            ingredients: "картофель очищенный, кабачки свежие, морковь очищенная, лук репчатый очищенный, масло растительное, томат-паста, бульон овощной, соль, петрушка зелень, чеснок очищенный, чёрный перец горошком, лавровый лист",
            nutrition: {
              protein: 4.6,
              fat: 12.9,
              carbs: 35.3
            },
            allergens: []
          },
          {
            id: "file-kurinoe-brizol",
            name: "Филе куриное «Бризоль»",
            weight: "100",
            unit: "г",
            price: 180,
            category: "mains",
            ingredients: "куриное филе, яйцо, мука пшеничная, масло растительное, приправа для курицы, молотый чёрный перец, соль",
            nutrition: {
              protein: 27.47,
              fat: 16.1,
              carbs: 10.61
            },
            allergens: [
              "Яйца",
              "Глютен"
            ]
          },
          {
            id: "grechka-s-gribami",
            name: "Гречка с грибами",
            weight: "150",
            unit: "г",
            price: 70,
            category: "sides",
            ingredients: "крупа гречневая, грибы шампиньоны, лук репчатый очищенный, соль, масло растительное, молотый чёрный перец, бульон грибной",
            nutrition: {
              protein: 9.9,
              fat: 2.86,
              carbs: 40.98
            },
            allergens: []
          },
          {
            id: "fasol-struchkovaya-s-kunzhutom",
            name: "Фасоль стручковая с кунжутом",
            weight: "150",
            unit: "г",
            price: 120,
            category: "sides",
            ingredients: "фасоль стручковая с/м, соус соевый, масло растительное, соль, кунжут",
            nutrition: {
              protein: 5.52,
              fat: 10.52,
              carbs: 7.43
            },
            allergens: [
              "Соя",
              "Кунжут"
            ]
          },
          {
            id: "kartofel-po-derevenski-dolkami",
            name: "Картофель по-деревенски дольками",
            weight: "150",
            unit: "г",
            price: 101,
            category: "sides",
            ingredients: "картофель дольки в кожуре с/м, масло фритюрное, соль, паприка",
            nutrition: {
              protein: 4,
              fat: 20.87,
              carbs: 32.61
            },
            allergens: []
          },
          {
            id: "kompot-iz-grush",
            name: "Компот из груш",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "свежие груши, сахар, лимонная кислота",
            nutrition: {
              protein: 0.12,
              fat: 0.08,
              carbs: 28.26
            },
            allergens: []
          },
          {
            id: "napitok-iz-karkade",
            name: "Напиток из каркаде",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "сахар, чай каркаде",
            nutrition: {
              protein: 0.02,
              fat: 0.02,
              carbs: 25.04
            },
            allergens: []
          },
          {
            id: "chay-v-assortimente",
            name: "Чай в ассортименте",
            weight: "200",
            unit: "мл",
            price: 40,
            category: "drinks",
            ingredients: "питьевая вода, сахар порционный, 5 г, пакетированный чай в ассортименте, 2 г",
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            allergens: []
          },
          {
            id: "wheat-bread",
            name: "Хлеб пшеничный",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб белый",
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            allergens: [
              "Глютен"
            ]
          },
          {
            id: "rye-bread",
            name: "Хлеб ржаной",
            weight: "20",
            unit: "г",
            price: 4,
            category: "bread",
            ingredients: "хлеб черный",
            nutrition: {
              protein: 1.32,
              fat: 0.22,
              carbs: 8.2
            },
            allergens: [
              "Глютен"
            ]
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-svekly-s-chernoslivom"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shchi-iz-svezhey-kapusty"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-myasnaya-osobaya",
                  "ovoshchnoe-ragu-s-kabachkami"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-s-gribami"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-grush",
                  "napitok-iz-karkade",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-svekly-s-chernoslivom",
                  "salat-kubanskiy-ovoshchnoy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "rassolnik-s-kuritsey",
                  "shchi-iz-svezhey-kapusty"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-myasnaya-osobaya",
                  "kuritsa-v-slivochnom-souse",
                  "ovoshchnoe-ragu-s-kabachkami",
                  "file-kurinoe-brizol"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-s-gribami"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-grush",
                  "napitok-iz-karkade",
                  "chay-v-assortimente"
                ]
              },
              {
                category: "bread",
                name: "Хлеб",
                options: [
                  "wheat-bread",
                  "rye-bread"
                ]
              }
            ]
          }
        ]
      }
    ]
  };

  // lib/campuses.ts
  var generatedPhotoCredit = "Сгенерировано по фотографиям столовой";
  var defaultCampus = {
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
      "Светильники над центральным проходом"
    ],
    directions: "Спуститесь из холла на подвальный этаж. Столовая справа.",
    source: "https://www.hse.ru/buildinghse/dining/myasn20"
  };
  var campuses = [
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
        "Вид на зал с верхнего уровня"
      ],
      directions: "Кафетерий на первом этаже строения 4.",
      source: "https://www.hse.ru/buildinghse/dining/shabolovka26"
    },
    {
      id: "pokrov11",
      title: "Покровский бульвар, 11",
      address: "Покровский бульвар, 11, корпус N",
      coordinates: [55.75451, 37.649217],
      hours: ["08:30–21:00", "09:00–18:00"],
      photoDirectory: "pokrov11/interior",
      photoCredit: generatedPhotoCredit,
      photos: [
        "Общий вид обеденного зала",
        "Касса столовой",
        "Общий стол в атриуме",
        "Места у панорамных окон",
        "Столики у оливкового дерева"
      ],
      directions: "Северный атриум, первый этаж корпуса N.",
      source: "https://www.hse.ru/buildinghse/dining/pokrov11"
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
        "Витрина с салатами"
      ],
      directions: "От главного входа поверните налево и поднимитесь на второй этаж.",
      source: "https://www.hse.ru/buildinghse/dining/myasn11"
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
        "Порционные салаты на раздаче"
      ],
      directions: "Строение 6, корпус Л, второй этаж. Из корпуса А ведёт переход.",
      source: "https://www.hse.ru/buildinghse/dining/stbasm"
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
        "Тарелки с овощными салатами"
      ],
      directions: "У главного входа поверните налево. Спуститесь на цокольный этаж и пройдите прямо.",
      source: "https://www.hse.ru/buildinghse/dining/tallin"
    }
  ];
  function findCampus(id) {
    return campuses.find((campus) => campus.id === id);
  }

  // lib/order-progress.ts
  var pickupCellCount = 24;
  var cellsFullMessage = `Все ${pickupCellCount} ячейки в этом корпусе заняты. Попробуйте ещё раз, когда освободится ячейка.`;
  var orderCodesFullMessage = "На этот день закончились номера заказов.";
  var stageInterval = 1e4;
  var preparingAfter = stageInterval;
  var readyAfter = preparingAfter + stageInterval;
  var collectedAfter = readyAfter + stageInterval;
  function firstFreeCell(orders) {
    const taken = new Set(orders.map((order) => order.pickupCell));
    for (let cell = 1; cell <= pickupCellCount; cell++) {
      if (!taken.has(cell)) return cell;
    }
    return null;
  }
  function orderProgress(order, now = Date.now()) {
    let status = order.status;
    let nextChangeIn = null;
    if (status !== "collected") {
      const age = now - order.createdAt;
      if (age < preparingAfter) {
        status = "received";
        nextChangeIn = preparingAfter - age;
      } else if (age < readyAfter) {
        status = "preparing";
        nextChangeIn = readyAfter - age;
      } else if (!order.createdAt || age < collectedAfter) {
        status = order.pickupCell == null ? "preparing" : "ready";
        if (order.createdAt) nextChangeIn = collectedAfter - age;
      } else {
        status = "collected";
      }
    }
    return { status, pickupCell: status === "ready" ? order.pickupCell : null, nextChangeIn };
  }

  // data/shabolovka-menu.json
  var shabolovka_menu_default = {
    days: [
      {
        date: "2026-11-23",
        weekday: "Понедельник",
        items: [
          {
            id: "shab-sendvich-s-kuritsey",
            weight: "180",
            name: "Сэндвич с курицей",
            category: "breakfast",
            price: 216,
            nutrition: {
              protein: 20.86,
              fat: 21.44,
              carbs: 40.68
            },
            ingredients: "хлеб Харрис, филе куриное запеч, сыр, кетчуп, майонез, салат айсберг, помидоры",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sendvich-s-vetchinoy-i-syrom",
            weight: "150",
            name: "Сэндвич с ветчиной и сыром",
            category: "breakfast",
            price: 204,
            nutrition: {
              protein: 15.16,
              fat: 21.56,
              carbs: 40.29
            },
            ingredients: "хлеб Харрис, ветчина, огурцы, кетчуп, майонез, салат айсберг, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-breakfast-salat-tsezar-s-kuritsey",
            weight: "200",
            name: "Салат Цезарь с курицей",
            category: "breakfast",
            price: 240,
            nutrition: {
              protein: 15.64,
              fat: 16.14,
              carbs: 12.8
            },
            ingredients: "сыр, филе куриное, гренки пшеничные, салат айсберг, томаты, соус цезарь",
            unit: "г",
            allergens: [],
            photoId: "salat-tsezar-s-kuritsey"
          },
          {
            id: "shab-breakfast-salat-grecheskiy-s-syrom-brynza",
            weight: "200",
            name: "Салат «Греческий» с сыром брынза",
            category: "breakfast",
            price: 200,
            nutrition: {
              protein: 3.46,
              fat: 13.64,
              carbs: 7.06
            },
            ingredients: "помидоры, огурцы, сыр брынза, перец болгарский, салат айсберг, лук красный, орегано, маслины, масло раст, соус соевый,чеснок, лимон",
            unit: "г",
            allergens: [],
            photoId: "salat-grecheskiy-s-syrom-brynza"
          },
          {
            id: "shab-fruktovyy-stakanchik",
            weight: "250",
            name: "Фруктовый стаканчик",
            category: "breakfast",
            price: 192,
            nutrition: {
              protein: 1.53,
              fat: 0.85,
              carbs: 22.88
            },
            ingredients: "груша, киви, яблоки, мандарин, лимонный сок, мята",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sup-molochnyy-vermishelevyy",
            weight: "200",
            name: "Суп молочный вермишелевый",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 6.54,
              fat: 9.08,
              carbs: 28.88
            },
            ingredients: "вермишель, вода, молоко 3,2%, сахар, соль, масло сливочное",
            unit: "г",
            allergens: []
          },
          {
            id: "kasha-ovsyanaya-na-vode-s-yagodami",
            weight: "200",
            name: "Каша овсяная на воде с ягодами",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 3.74,
              fat: 1.8,
              carbs: 26.28
            },
            ingredients: "Крупа геркулес, вода, соль, сахар, ягодная смесь с/м",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-tost-s-vetchinoy-i-yaytsom",
            weight: "120",
            name: "Тост с ветчиной и яйцом",
            category: "breakfast",
            price: 102,
            nutrition: {
              protein: 14.9,
              fat: 23.08,
              carbs: 20.54
            },
            ingredients: "Хлеб Харрис, майонез, кетчуп, яйцо, ветчина из индейки, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kesadilya-s-vetchinoy-i-syrom",
            weight: "170",
            name: "Кесадилья с ветчиной и сыром",
            category: "breakfast",
            price: 156,
            nutrition: {
              protein: 10.82,
              fat: 34.72,
              carbs: 41.56
            },
            ingredients: "Тортилья пшеничная, майонез, кетчуп, ветчина, помидоры, сыр",
            unit: "г",
            allergens: [],
            photoId: "kesadilya-s-vetchinoy-syrom-pomidorami"
          },
          {
            id: "shab-sosiska-kurinaya-gril",
            weight: "70",
            name: "Сосиска куриная гриль",
            category: "breakfast",
            price: 144,
            nutrition: {
              protein: 12.16,
              fat: 14.4,
              carbs: 0.76
            },
            ingredients: "Сосиска куриная",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-syrnik-tvorozhnyy",
            weight: "70",
            name: "Сырник творожный",
            category: "breakfast",
            price: 65,
            nutrition: {
              protein: 10.15,
              fat: 5.52,
              carbs: 16.27
            },
            ingredients: "Сырники п/ф с/м, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-naggetsy-kurinye",
            weight: "120",
            name: "Наггетсы куриные",
            category: "breakfast",
            price: 160,
            nutrition: {
              protein: 15,
              fat: 31.97,
              carbs: 27
            },
            ingredients: "масло раст, п/ф нагетсы куриные",
            unit: "г",
            allergens: []
          },
          {
            id: "pitstsa-domashnyaya",
            weight: "115",
            name: "Пицца «Домашняя»",
            category: "breakfast",
            price: 120,
            nutrition: {
              protein: 6.32,
              fat: 16.82,
              carbs: 25.18
            },
            ingredients: "основа для пиццы с/м, кетчуп, майонез, ветчина, перец болгарский, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-tvorog-s-yagodami",
            weight: "100",
            name: "Творог с ягодами",
            category: "breakfast",
            price: 96,
            nutrition: {
              protein: 13.31,
              fat: 7,
              carbs: 8.02
            },
            ingredients: "творог 9%, сметана, ягодная смесь с/м, сахар",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-shaurma-s-kuritsey",
            weight: "150",
            name: "Шаурма с курицей",
            category: "breakfast",
            price: 180,
            nutrition: {
              protein: 23.23,
              fat: 15,
              carbs: 33.66
            },
            ingredients: "лаваш армянский, шаурма куриная б/к, майонез, кетчуп, помидоры, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-bitye-ogurtsy-po-koreyski",
            weight: "100",
            name: "Битые огурцы по-корейски",
            category: "salads",
            price: 96,
            nutrition: {
              protein: 1.04,
              fat: 11.83,
              carbs: 7.42
            },
            ingredients: "Огурцы малосольные, морковь по-корейски, кунжут обжаренный, кинза, масло кунжутное, масло растительное, кетчуп, соус кисло-сладкий, соус соевый, сахар, уксус 9 %",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-stolichnyy-s-vetchinoy",
            weight: "100",
            name: "Салат «Столичный» с ветчиной",
            category: "salads",
            price: 105,
            nutrition: {
              protein: 5.2,
              fat: 10.27,
              carbs: 2.47
            },
            ingredients: "Кукуруза консервированная, яйцо отварное, ветчина, огурцы свежие, майонез, соль, укроп",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-vitaminnyy-salat-s-pertsem-i-yablokami",
            weight: "100",
            name: "Витаминный салат с перцем и яблоками",
            category: "salads",
            price: 75,
            nutrition: {
              protein: 1.69,
              fat: 10.18,
              carbs: 12
            },
            ingredients: "Очищенная капуста (п/ф), очищенная морковь (п/ф), болгарский перец (п/ф), очищенные яблоки (п/ф), растительное масло, лимонный сок (п/ф), сахар, соль, укроп (п/ф)",
            unit: "г",
            allergens: []
          },
          {
            id: "sup-delikatesnyy-s-kuritsey",
            weight: "250",
            name: "Суп «Деликатесный» с курицей",
            category: "soups",
            price: 95,
            nutrition: {
              protein: 4.72,
              fat: 5.91,
              carbs: 2.15
            },
            ingredients: "Омлет натуральный (п/ф), очищенная морковь, очищенный репчатый лук, растительное масло, вода для блюд, куриный бульон, соль, чёрный молотый перец, зелёный горошек с/м, куриное мясо для шаурмы б/к, петрушка (зелень)",
            unit: "г",
            allergens: []
          },
          {
            id: "bulon-kurinyy-s-zelenyu-i-grenkami",
            weight: "250/20",
            name: "Бульон куриный с зеленью и гренками",
            category: "soups",
            price: 72,
            nutrition: {
              protein: 2.89,
              fat: 1.56,
              carbs: 8.03
            },
            ingredients: "Бульон куриный, укроп, гренки пшеничные",
            unit: "г",
            allergens: []
          },
          {
            id: "shchi-boyarskie-s-gribami",
            weight: "250",
            name: "Щи «Боярские» с грибами",
            category: "soups",
            price: 90,
            nutrition: {
              protein: 1.19,
              fat: 1.49,
              carbs: 6.68
            },
            ingredients: "Картофель, капуста, лук, морковь, томат - паста, шампиньоны, соль, перец, петрушка, чеснок, вода",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-bifshteks-rublenyy",
            weight: "90",
            name: "Бифштекс рубленый",
            category: "mains",
            price: 180,
            nutrition: {
              protein: 21.21,
              fat: 25.34,
              carbs: 1.39
            },
            ingredients: "Куриное филе, свинина, шаурма, лук репчатый, вода, соль, перец, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kurinoe-file-brizol",
            weight: "90",
            name: "Куриное филе «Бризоль»",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 27.07,
              fat: 17.48,
              carbs: 5.32
            },
            ingredients: "Куриное филе, яйцо, мука пшеничная, соль, перец, чеснок сушенный, масло раст",
            unit: "г",
            allergens: [],
            photoId: "file-kurinoe-brizol"
          },
          {
            id: "podzharka-iz-svininy",
            weight: "125/50",
            name: "Поджарка из свинины",
            category: "mains",
            price: 180,
            nutrition: {
              protein: 15.76,
              fat: 26.81,
              carbs: 6.36
            },
            ingredients: "Свинина, масло раст., лук репчатый, соль, перец черный, чесночное масло, соус томатный, вода",
            unit: "г",
            allergens: []
          },
          {
            id: "mintay-zharenyy-v-sukharyakh-panko",
            weight: "90",
            name: "Минтай жареный в сухарях «Панко»",
            category: "mains",
            price: 210,
            nutrition: {
              protein: 18.39,
              fat: 12.02,
              carbs: 10.45
            },
            ingredients: "Филе минтая, мука пшеничная, льезон на молоке, сухари Панко, соль, перец, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "svinina-po-frantsuzski",
            weight: "100",
            name: "Свинина по-французски",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 18.77,
              fat: 32.97,
              carbs: 4.89
            },
            ingredients: "Свинина, помидоры, лук репчатый, масло раст., соль, мука пшеничная, приправа паприка, перец, майонез, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "file-indeyki-otvarnoe",
            weight: "100",
            name: "Филе индейки отварное",
            category: "mains",
            price: 240,
            nutrition: {
              protein: 32.97,
              fat: 2.63,
              carbs: 0.84
            },
            ingredients: "Филе индейки, соль, лук, специи",
            unit: "г",
            allergens: []
          },
          {
            id: "ris-otvarnoy",
            weight: "150",
            name: "Рис отварной",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 5.15,
              fat: 8.64,
              carbs: 38.23
            },
            ingredients: "крупа рис пропар., масло растительное, соль приправа",
            unit: "г",
            allergens: []
          },
          {
            id: "makarony-otvarnye-s-sousom-pesto",
            weight: "150",
            name: "Макароны отварные с соусом «Песто»",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 4.68,
              fat: 7.46,
              carbs: 33.09
            },
            ingredients: 'Макароны, соль, соус "Песто"',
            unit: "г",
            allergens: []
          },
          {
            id: "ovoshchi-na-paru-trio",
            weight: "150",
            name: "Овощи на пару трио",
            category: "sides",
            price: 144,
            nutrition: {
              protein: 2.85,
              fat: 7.81,
              carbs: 5.11
            },
            ingredients: "Капуста цветная, капуста брокколи, фасоль стручковая, соус соевый, масло раст., соль, зелень, чесночная паста",
            unit: "г",
            allergens: []
          },
          {
            id: "kompot-iz-yablok-s-karkade",
            weight: "200",
            name: "Компот из яблок с каркаде",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.12,
              fat: 0.08,
              carbs: 25.32
            },
            ingredients: "Сахар вес., Яблоки свежий, *Вода для блюд, Чай каркаде",
            unit: "мл",
            allergens: []
          },
          {
            id: "kompot-iz-sukhofruktov",
            weight: "200",
            name: "Компот из сухофруктов",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 5.15,
              fat: 8.64,
              carbs: 38.23
            },
            ingredients: "Компотная смесь из сухофруктов, Сахар вес., Лимонная кислота, *Вода для блюд",
            unit: "мл",
            allergens: []
          },
          {
            id: "shab-chay-chernyy-chay-zelenyy-pak-0-02-g",
            weight: "200",
            name: "Чай черный/ чай зеленый (пак 0,02 г.)",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            ingredients: "чай пакетированный, сахар, вода; tea bags, sugar, water",
            unit: "мл",
            allergens: [],
            photoId: "chay-v-assortimente"
          },
          {
            id: "shab-wheat-bread-two",
            weight: "20",
            name: "Хлеб пшеничный (2 кус)",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 7.05,
              fat: 2.09,
              carbs: 51.4
            },
            ingredients: "хлеб пшеничный",
            unit: "г",
            allergens: [],
            photoId: "wheat-bread"
          },
          {
            id: "shab-rye-bread-two",
            weight: "20",
            name: "Хлеб ржаной (2 кус)",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 6.6,
              fat: 1.1,
              carbs: 41
            },
            ingredients: "хлеб ржаной",
            unit: "г",
            allergens: [],
            photoId: "rye-bread"
          },
          {
            id: "wheat-bread",
            weight: "20",
            name: "Хлеб пшеничный",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            ingredients: "хлеб пшеничный",
            unit: "г",
            allergens: []
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "shab-vitaminnyy-salat-s-pertsem-i-yablokami"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "bulon-kurinyy-s-zelenyu-i-grenkami",
                  "shchi-boyarskie-s-gribami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "shab-bifshteks-rublenyy"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "ris-otvarnoy"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yablok-s-karkade"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "shab-bitye-ogurtsy-po-koreyski",
                  "shab-salat-stolichnyy-s-vetchinoy",
                  "shab-vitaminnyy-salat-s-pertsem-i-yablokami"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "sup-delikatesnyy-s-kuritsey",
                  "bulon-kurinyy-s-zelenyu-i-grenkami",
                  "shchi-boyarskie-s-gribami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "shab-bifshteks-rublenyy",
                  "shab-kurinoe-file-brizol",
                  "podzharka-iz-svininy",
                  "svinina-po-frantsuzski"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "ris-otvarnoy",
                  "makarony-otvarnye-s-sousom-pesto",
                  "ovoshchi-na-paru-trio"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yablok-s-karkade",
                  "kompot-iz-sukhofruktov"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-24",
        weekday: "Вторник",
        items: [
          {
            id: "shab-desert-tvorozhnyy-s-myusli-i-yagodami",
            weight: "210",
            name: "Десерт творожный с мюсли и ягодами",
            category: "breakfast",
            price: 179,
            nutrition: {
              protein: 6.98,
              fat: 12.3,
              carbs: 37.1
            },
            ingredients: "крупа геркулес, творожная масса, варенье из смородины, малина",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sendvich-s-kuritsey",
            weight: "180",
            name: "Сэндвич с курицей",
            category: "breakfast",
            price: 216,
            nutrition: {
              protein: 20.86,
              fat: 21.44,
              carbs: 40.68
            },
            ingredients: "хлеб Харрис, филе куриное запеч, сыр, кетчуп, майонез, салат айсберг, помидоры",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sendvich-s-vetchinoy-i-syrom",
            weight: "150",
            name: "Сэндвич с ветчиной и сыром",
            category: "breakfast",
            price: 204,
            nutrition: {
              protein: 15.16,
              fat: 21.56,
              carbs: 40.29
            },
            ingredients: "хлеб Харрис, ветчина, огурцы, кетчуп, майонез, салат айсберг, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-breakfast-salat-tsezar-s-kuritsey",
            weight: "200",
            name: "Салат Цезарь с курицей",
            category: "breakfast",
            price: 240,
            nutrition: {
              protein: 15.64,
              fat: 16.14,
              carbs: 12.8
            },
            ingredients: "сыр, филе куриное, гренки пшеничные, салат айсберг, томаты, соус цезарь",
            unit: "г",
            allergens: [],
            photoId: "salat-tsezar-s-kuritsey"
          },
          {
            id: "shab-breakfast-salat-grecheskiy-s-syrom-brynza",
            weight: "200",
            name: "Салат «Греческий» с сыром брынза",
            category: "breakfast",
            price: 200,
            nutrition: {
              protein: 3.46,
              fat: 13.64,
              carbs: 7.06
            },
            ingredients: "помидоры, огурцы, сыр брынза, перец болгарский, салат айсберг, лук красный, орегано, маслины, масло раст, соус соевый,чеснок, лимон",
            unit: "г",
            allergens: [],
            photoId: "salat-grecheskiy-s-syrom-brynza"
          },
          {
            id: "shab-fruktovyy-stakanchik",
            weight: "250",
            name: "Фруктовый стаканчик",
            category: "breakfast",
            price: 192,
            nutrition: {
              protein: 1.53,
              fat: 0.85,
              carbs: 22.88
            },
            ingredients: "груша, киви, яблоки, мандарин, лимонный сок, мята",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kasha-druzhba-molochnaya",
            weight: "200/10",
            name: "Каша «Дружба» молочная",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 6.54,
              fat: 9.08,
              carbs: 28.88
            },
            ingredients: "крупа рис, пшено, вода, молоко 3,2%, сахар, соль, масло сливочное",
            unit: "г",
            allergens: []
          },
          {
            id: "kasha-ovsyanaya-na-vode-s-yagodami",
            weight: "200",
            name: "Каша овсяная на воде с ягодами",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 3.74,
              fat: 1.8,
              carbs: 26.28
            },
            ingredients: "Крупа геркулес, вода, соль, сахар, ягодная смесь с/м",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-tost-s-vetchinoy-i-yaytsom",
            weight: "120",
            name: "Тост с ветчиной и яйцом",
            category: "breakfast",
            price: 102,
            nutrition: {
              protein: 14.9,
              fat: 23.08,
              carbs: 20.54
            },
            ingredients: "Хлеб Харрис, майонез, кетчуп, яйцо, ветчина из индейки, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kesadilya-s-vetchinoy-i-syrom",
            weight: "170",
            name: "Кесадилья с ветчиной и сыром",
            category: "breakfast",
            price: 156,
            nutrition: {
              protein: 10.82,
              fat: 34.72,
              carbs: 41.56
            },
            ingredients: "Тортилья пшеничная, майонез, кетчуп, ветчина, помидоры, сыр",
            unit: "г",
            allergens: [],
            photoId: "kesadilya-s-vetchinoy-syrom-pomidorami"
          },
          {
            id: "shab-sosiska-kurinaya-gril",
            weight: "70",
            name: "Сосиска куриная гриль",
            category: "breakfast",
            price: 144,
            nutrition: {
              protein: 12.16,
              fat: 14.4,
              carbs: 0.76
            },
            ingredients: "Сосиска куриная",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-blinchik-s-vishney",
            weight: "55",
            name: "Блинчик с вишней",
            category: "breakfast",
            price: 55,
            nutrition: {
              protein: 2.43,
              fat: 23.66,
              carbs: 20.74
            },
            ingredients: "блины из пшеничной муки с вишневой начинкой замороженные, масло растит",
            unit: "г",
            allergens: [],
            photoId: "bliny-s-vishney"
          },
          {
            id: "shab-syrnik-tvorozhnyy",
            weight: "70",
            name: "Сырник творожный",
            category: "breakfast",
            price: 65,
            nutrition: {
              protein: 10.15,
              fat: 5.52,
              carbs: 16.27
            },
            ingredients: "Сырники п/ф с/м, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-naggetsy-kurinye",
            weight: "120",
            name: "Наггетсы куриные",
            category: "breakfast",
            price: 160,
            nutrition: {
              protein: 15,
              fat: 31.97,
              carbs: 27
            },
            ingredients: "масло раст, п/ф нагетсы куриные",
            unit: "г",
            allergens: []
          },
          {
            id: "pitstsa-domashnyaya",
            weight: "115",
            name: "Пицца «Домашняя»",
            category: "breakfast",
            price: 120,
            nutrition: {
              protein: 6.32,
              fat: 16.82,
              carbs: 25.18
            },
            ingredients: "основа для пиццы с/м, кетчуп, майонез, ветчина, перец болгарский, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-tvorog-s-yagodami",
            weight: "100",
            name: "Творог с ягодами",
            category: "breakfast",
            price: 96,
            nutrition: {
              protein: 13.31,
              fat: 7,
              carbs: 8.02
            },
            ingredients: "творог 9%, сметана, ягодная смесь с/м, сахар",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-tsezar-s-kuritsey",
            weight: "200",
            name: "Салат Цезарь с курицей",
            category: "salads",
            price: 240,
            nutrition: {
              protein: 15.64,
              fat: 16.14,
              carbs: 12.8
            },
            ingredients: "сыр, филе куриное, гренки пшеничные, салат айсберг, томаты, соус цезарь",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-iz-zapechennoy-svekly-s-ogurtsom",
            weight: "100",
            name: "Салат из запеченной свеклы с огурцом",
            category: "salads",
            price: 80,
            nutrition: {
              protein: 1.47,
              fat: 8.09,
              carbs: 8.16
            },
            ingredients: "Запечённая свёкла (п/ф), свежие огурцы (п/ф), чесночная заправка (п/ф), китайский салат (п/ф), красный лук (п/ф), укроп (п/ф), петрушка (п/ф)",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-iz-kalmarov-s-morskoy-kapustoy",
            weight: "100",
            name: "Салат из кальмаров с морской капустой",
            category: "salads",
            price: 130,
            nutrition: {
              protein: 6.57,
              fat: 8.16,
              carbs: 2.33
            },
            ingredients: "Кальмар (тушка зачищенная), капуста морская, морковь очищенная, яйцо отварное, лук репчатый, майонез, соль, перец чёрный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-iz-kinoa-i-nuta-s-pomidorami",
            weight: "100",
            name: "Салат из киноа и нута с помидорами",
            category: "salads",
            price: 100,
            nutrition: {
              protein: 5.05,
              fat: 9.92,
              carbs: 17.68
            },
            ingredients: "Крупа киноа отварная, крупа нут, перец болгарский, помидоры, заправка на греческий салат",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sup-paprikash-ovoshchnoy",
            weight: "250",
            name: "Суп «Паприкаш» овощной",
            category: "soups",
            price: 95,
            nutrition: {
              protein: 2.55,
              fat: 6.52,
              carbs: 15.67
            },
            ingredients: "картофель очищенный, перец с/м, смесь овощная с/м, морковь очищенная, лук репчатый очищенный, томаты кубик с/м, масло растительное, томат-паста, сахар вес., бульон овощной, соль приправа, петрушка зелень, приправа паприка дробленная, приправа орегано, приправа перец черный молотый, приправа лавровый лист, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "sup-kharcho-s-govyadinoy",
            weight: "250",
            name: "Суп-харчо с говядиной",
            category: "soups",
            price: 140,
            nutrition: {
              protein: 8.65,
              fat: 6.67,
              carbs: 23.73
            },
            ingredients: "лук репчатый очищенный, говядина б/к, крупа рис пропар., томат-паста, соус ткемали, масло растительное, сахар вес., чеснок очищенный, бульон говяжий, кинза зелень, морковь очищенная, соль приправа, приправа паприка, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "bulon-govyazhiy-s-zelenyu-i-grenkami",
            weight: "250",
            name: "Бульон говяжий с зеленью и гренками",
            category: "soups",
            price: 72,
            nutrition: {
              protein: 3.38,
              fat: 1.47,
              carbs: 7.71
            },
            ingredients: "Бульон говжий, перец черный молотый, соль, лавровый лист",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kokorito-iz-kuritsy",
            weight: "90",
            name: "Кокорито из курицы",
            category: "mains",
            price: 154,
            nutrition: {
              protein: 17.59,
              fat: 13.42,
              carbs: 7.51
            },
            ingredients: "куриное филе, молоко 3,2%, морковь очищенная, майонез, яйцо, лук репчатый очищенный, мука пшеничная, масло растительное, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "file-indeyki-zapechennoe-s-gribami",
            weight: "100",
            name: "Филе индейки, запеченное с грибами",
            category: "mains",
            price: 210,
            nutrition: {
              protein: 20.45,
              fat: 17.4,
              carbs: 9.93
            },
            ingredients: "индейка филе, грибы шампиньоны с/м, лук репчатый очищенный, сыр, майонез, мука пшеничная, масло растительное, соль приправа, приправа перец черный молотый, приправа чеснок сушеный, бульон грибной",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-zraza-rybnaya-farshirovannaya-syrom-i-zelenym-maslom",
            weight: "100",
            name: "Зраза рыбная, фаршированная сыром и зеленым маслом",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 18.52,
              fat: 20.55,
              carbs: 9.81
            },
            ingredients: "филе минтая, филе сайды, молоко 3,2%, сыр, хлеб белый, масло растительное, масло сливочное, сухари панировочные, яйцо, укроп зелень, соль приправа, приправа перец черный молотый, лимон свежий",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-govyadina-otvarnaya",
            weight: "90",
            name: "Говядина отварная",
            category: "mains",
            price: 250,
            nutrition: {
              protein: 28.87,
              fat: 13.93,
              carbs: 0.38
            },
            ingredients: "говядина б/к, соль приправа, приправа лавровый лист, приправа перец черный горошек, лук репчатый очищенный, морковь очищенная",
            unit: "г",
            allergens: []
          },
          {
            id: "buzhenina-pripushchennaya-s-ovoshchami",
            weight: "82/20",
            name: "Буженина припущенная с овощами",
            category: "mains",
            price: 210,
            nutrition: {
              protein: 14.96,
              fat: 37.08,
              carbs: 2.04
            },
            ingredients: "свинина шея, смесь овощная с/м, масло растительное, соль приправа, горчица, чеснок очищенный, бульон овощной, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-pasta-s-ovoshchami-i-syrom-tofu",
            weight: "200",
            name: "Паста с овощами и сыром тофу",
            category: "mains",
            price: 150,
            nutrition: {
              protein: 10.66,
              fat: 13.86,
              carbs: 50.08
            },
            ingredients: "макароны спагетти, кабачки свежие, морковь очищенная, сыр тофу, перец свежий болгарский, масло растительное, лук репчатый очищенный, соль приправа, чеснок очищенный, бульон овощной, приправа перец черный молотый, петрушка зелень, приправа базилик, укроп зелень",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-odzhakhuri-so-svininoy",
            weight: "250",
            name: "Оджахури со свининой",
            category: "mains",
            price: 220,
            nutrition: {
              protein: 19.3,
              fat: 23.38,
              carbs: 43.67
            },
            ingredients: "картофель очищенный, свинина б/к, лук репчатый очищенный, масло растительное, перец красный острый чили свежий, соль приправа, чеснок очищенный, приправа паприка, приправа хмели-сунели, бульон овощной, кинза зелень, петрушка зелень, приправа кориандр молотый, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "kuritsa-v-smetannom-souse-s-pesto",
            weight: "75/50",
            name: "Курица в сметанном соусе с песто",
            category: "mains",
            price: 200,
            nutrition: {
              protein: 21.04,
              fat: 12.65,
              carbs: 2.21
            },
            ingredients: "куриное филе, помидоры свежие, масло растительное, молоко 3,2%, соль приправа, сливки 22%, петрушка зелень, мука пшеничная, укроп зелень, приправа перец черный молотый, лимон свежий, бульон овощной, сахар вес., чеснок очищенный, приправа базилик, сметана продукт 20%",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kuskus-s-ovoshchami",
            weight: "150",
            name: "Кускус с овощами",
            category: "sides",
            price: 116,
            nutrition: {
              protein: 5.76,
              fat: 5.82,
              carbs: 30.84
            },
            ingredients: "смесь овощная с/м, крупа кускус, морковь очищенная, лук репчатый очищенный, масло растительное, соль приправа, бульон овощной, приправа карри",
            unit: "г",
            allergens: []
          },
          {
            id: "fasol-struchkovaya-s-kunzhutom",
            weight: "150",
            name: "Фасоль стручковая с кунжутом",
            category: "sides",
            price: 120,
            nutrition: {
              protein: 5.52,
              fat: 10.52,
              carbs: 7.43
            },
            ingredients: "фасоль стручковая с/м, соус соевый, масло растительное, соль приправа, кунжут",
            unit: "г",
            allergens: []
          },
          {
            id: "grechka-otvarnaya",
            weight: "150",
            name: "Гречка отварная",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 9.07,
              fat: 7.36,
              carbs: 44.92
            },
            ingredients: "крупа гречневая, масло растительное, соль приправа",
            unit: "г",
            allergens: []
          },
          {
            id: "kartofelnoe-pyure",
            weight: "150",
            name: "Картофельное пюре",
            category: "sides",
            price: 70,
            nutrition: {
              protein: 2.33,
              fat: 3.4,
              carbs: 15
            },
            ingredients: "Картофель, соль, молоко; Potatoes, salt, milk",
            unit: "г",
            allergens: []
          },
          {
            id: "kompot-iz-yagodnoy-smesi",
            weight: "200",
            name: "Компот из ягодной смеси",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.56,
              fat: 0.08,
              carbs: 24.26
            },
            ingredients: "ягодная смесь с/м, сахар вес., лимонная кислота",
            unit: "мл",
            allergens: []
          },
          {
            id: "napitok-iz-tsitrusovykh",
            weight: "200",
            name: "Напиток из цитрусовых",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.14,
              fat: 0.03,
              carbs: 13.46
            },
            ingredients: "Апельсин, лимон, сахар, лимонная кислота",
            unit: "мл",
            allergens: []
          },
          {
            id: "shab-chay-chernyy-chay-zelenyy-pak-0-02-g",
            weight: "200",
            name: "Чай черный/ чай зеленый (пак 0,02 г.)",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            ingredients: "чай пакетированный, сахар, вода; tea bags, sugar, water",
            unit: "мл",
            allergens: [],
            photoId: "chay-v-assortimente"
          },
          {
            id: "wheat-bread",
            weight: "20",
            name: "Хлеб пшеничный",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 1.41,
              fat: 0.42,
              carbs: 10.28
            },
            ingredients: "хлеб пшеничный",
            unit: "г",
            allergens: []
          },
          {
            id: "rye-bread",
            weight: "20",
            name: "Хлеб ржаной",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 1.39,
              fat: 0.23,
              carbs: 8.61
            },
            ingredients: "хлеб ржаной",
            unit: "г",
            allergens: []
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-zapechennoy-svekly-s-ogurtsom"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-paprikash-ovoshchnoy",
                  "bulon-govyazhiy-s-zelenyu-i-grenkami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "shab-kokorito-iz-kuritsy"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-otvarnaya"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yagodnoy-smesi",
                  "napitok-iz-tsitrusovykh"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-tsezar-s-kuritsey",
                  "salat-iz-zapechennoy-svekly-s-ogurtsom",
                  "shab-salat-iz-kalmarov-s-morskoy-kapustoy",
                  "shab-salat-iz-kinoa-i-nuta-s-pomidorami"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-paprikash-ovoshchnoy",
                  "sup-kharcho-s-govyadinoy",
                  "bulon-govyazhiy-s-zelenyu-i-grenkami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "shab-kokorito-iz-kuritsy",
                  "file-indeyki-zapechennoe-s-gribami",
                  "shab-zraza-rybnaya-farshirovannaya-syrom-i-zelenym-maslom",
                  "kuritsa-v-smetannom-souse-s-pesto"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "shab-kuskus-s-ovoshchami",
                  "fasol-struchkovaya-s-kunzhutom",
                  "grechka-otvarnaya",
                  "kartofelnoe-pyure"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yagodnoy-smesi",
                  "napitok-iz-tsitrusovykh"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-25",
        weekday: "Среда",
        items: [
          {
            id: "shab-desert-tvorozhnyy-s-myusli-i-yagodami",
            weight: "210",
            name: "Десерт творожный с мюсли и ягодами",
            category: "breakfast",
            price: 179,
            nutrition: {
              protein: 6.98,
              fat: 12.3,
              carbs: 37.1
            },
            ingredients: "крупа геркулес, творожная масса, варенье из смородины, малина",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sendvich-s-kuritsey",
            weight: "180",
            name: "Сэндвич с курицей",
            category: "breakfast",
            price: 216,
            nutrition: {
              protein: 20.86,
              fat: 21.44,
              carbs: 40.68
            },
            ingredients: "хлеб Харрис, филе куриное запеч, сыр, кетчуп, майонез, салат айсберг, помидоры",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sendvich-s-vetchinoy-i-syrom",
            weight: "150",
            name: "Сэндвич с ветчиной и сыром",
            category: "breakfast",
            price: 204,
            nutrition: {
              protein: 15.16,
              fat: 21.56,
              carbs: 40.29
            },
            ingredients: "хлеб Харрис, ветчина, огурцы, кетчуп, майонез, салат айсберг, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-breakfast-salat-tsezar-s-kuritsey",
            weight: "200",
            name: "Салат Цезарь с курицей",
            category: "breakfast",
            price: 240,
            nutrition: {
              protein: 15.64,
              fat: 16.14,
              carbs: 12.8
            },
            ingredients: "сыр, филе куриное, гренки пшеничные, салат айсберг, томаты, соус цезарь",
            unit: "г",
            allergens: [],
            photoId: "salat-tsezar-s-kuritsey"
          },
          {
            id: "shab-breakfast-salat-grecheskiy-s-syrom-brynza",
            weight: "200",
            name: "Салат «Греческий» с сыром брынза",
            category: "breakfast",
            price: 200,
            nutrition: {
              protein: 3.46,
              fat: 13.64,
              carbs: 7.06
            },
            ingredients: "помидоры, огурцы, сыр брынза, перец болгарский, салат айсберг, лук красный, орегано, маслины, масло раст, соус соевый,чеснок, лимон",
            unit: "г",
            allergens: [],
            photoId: "salat-grecheskiy-s-syrom-brynza"
          },
          {
            id: "shab-fruktovyy-stakanchik",
            weight: "250",
            name: "Фруктовый стаканчик",
            category: "breakfast",
            price: 192,
            nutrition: {
              protein: 1.53,
              fat: 0.85,
              carbs: 22.88
            },
            ingredients: "груша, киви, яблоки, мандарин, лимонный сок, мята",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kasha-druzhba-molochnaya",
            weight: "200/10",
            name: "Каша «Дружба» молочная",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 6.54,
              fat: 9.08,
              carbs: 28.88
            },
            ingredients: "крупа рис, пшено, вода, молоко 3,2%, сахар, соль, масло сливочное",
            unit: "г",
            allergens: []
          },
          {
            id: "kasha-ovsyanaya-na-vode-s-yagodami",
            weight: "200",
            name: "Каша овсяная на воде с ягодами",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 3.74,
              fat: 1.8,
              carbs: 26.28
            },
            ingredients: "Крупа геркулес, вода, соль, сахар, ягодная смесь с/м",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-tost-s-vetchinoy-i-yaytsom",
            weight: "120",
            name: "Тост с ветчиной и яйцом",
            category: "breakfast",
            price: 102,
            nutrition: {
              protein: 14.9,
              fat: 23.08,
              carbs: 20.54
            },
            ingredients: "Хлеб Харрис, майонез, кетчуп, яйцо, ветчина из индейки, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kesadilya-s-vetchinoy-i-syrom",
            weight: "170",
            name: "Кесадилья с ветчиной и сыром",
            category: "breakfast",
            price: 156,
            nutrition: {
              protein: 10.82,
              fat: 34.72,
              carbs: 41.56
            },
            ingredients: "Тортилья пшеничная, майонез, кетчуп, ветчина, помидоры, сыр",
            unit: "г",
            allergens: [],
            photoId: "kesadilya-s-vetchinoy-syrom-pomidorami"
          },
          {
            id: "shab-sosiska-kurinaya-gril",
            weight: "70",
            name: "Сосиска куриная гриль",
            category: "breakfast",
            price: 144,
            nutrition: {
              protein: 12.16,
              fat: 14.4,
              carbs: 0.76
            },
            ingredients: "Сосиска куриная",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-blinchik-s-vishney",
            weight: "55",
            name: "Блинчик с вишней",
            category: "breakfast",
            price: 55,
            nutrition: {
              protein: 2.43,
              fat: 23.66,
              carbs: 20.74
            },
            ingredients: "блины из пшеничной муки с вишневой начинкой замороженные, масло растит",
            unit: "г",
            allergens: [],
            photoId: "bliny-s-vishney"
          },
          {
            id: "shab-syrnik-tvorozhnyy",
            weight: "70",
            name: "Сырник творожный",
            category: "breakfast",
            price: 65,
            nutrition: {
              protein: 10.15,
              fat: 5.52,
              carbs: 16.27
            },
            ingredients: "Сырники п/ф с/м, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-naggetsy-kurinye",
            weight: "120",
            name: "Наггетсы куриные",
            category: "breakfast",
            price: 160,
            nutrition: {
              protein: 15,
              fat: 31.97,
              carbs: 27
            },
            ingredients: "масло раст, п/ф нагетсы куриные",
            unit: "г",
            allergens: []
          },
          {
            id: "pitstsa-domashnyaya",
            weight: "115",
            name: "Пицца «Домашняя»",
            category: "breakfast",
            price: 120,
            nutrition: {
              protein: 6.32,
              fat: 16.82,
              carbs: 25.18
            },
            ingredients: "основа для пиццы с/м, кетчуп, майонез, ветчина, перец болгарский, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-grecheskiy-s-syrom-brynza",
            weight: "200",
            name: "Салат «Греческий» с сыром брынза",
            category: "salads",
            price: 200,
            nutrition: {
              protein: 3.46,
              fat: 13.64,
              carbs: 7.06
            },
            ingredients: "помидоры, огурцы, сыр брынза, перец болгарский, салат айсберг, лук красный, орегано, маслины, масло раст, соус соевый,чеснок, лимон",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-vitaminnyy-s-zelenym-goroshkom",
            weight: "100",
            name: "Салат «Витаминный» с зеленым горошком",
            category: "salads",
            price: 75,
            nutrition: {
              protein: 1.66,
              fat: 10.88,
              carbs: 4.07
            },
            ingredients: "капуста белокочанная очищенная, морковь очищенная, горошек зеленый конс., перец свежий болгарский, масло растительное, соль приправа, лук зеленый",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-studencheskiy-s-vetchinoy",
            weight: "100",
            name: "Салат «Студенческий» с ветчиной",
            category: "salads",
            price: 105,
            nutrition: {
              protein: 6.12,
              fat: 14.34,
              carbs: 2.77
            },
            ingredients: "ветчина, огурцы свежий, яйцо, кукуруза конс., майонез, соль приправа, укроп зелень",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-krabovyy",
            weight: "100",
            name: "Салат крабовый",
            category: "salads",
            price: 105,
            nutrition: {
              protein: 3.45,
              fat: 9.91,
              carbs: 13.99
            },
            ingredients: "Крабовые палочки, яйцо, огурцы, кукуруза конс., крупа рисовая, майонез, соль",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sup-iz-tomatov-i-bolgarskogo-pertsa",
            weight: "250",
            name: "Суп из томатов и болгарского перца",
            category: "soups",
            price: 90,
            nutrition: {
              protein: 2.23,
              fat: 13.7,
              carbs: 15.32
            },
            ingredients: "томаты кубик с/м, картофель очищенный, перец с/м, морковь очищенная, лук репчатый очищенный, масло растительное, кукуруза конс., томат-паста, соль приправа, бульон овощной, петрушка зелень, чеснок очищенный, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "shchi-zelenye-so-shpinatom-i-kuritsey",
            weight: "250",
            name: "Щи зеленые со шпинатом и курицей",
            category: "soups",
            price: 100,
            nutrition: {
              protein: 12.72,
              fat: 22.17,
              carbs: 11.85
            },
            ingredients: "картофель очищенный, шпинат с/м, куриное окорочка н/к, масло растительное, яйцо, морковь очищенная, лук репчатый очищенный, соль приправа, бульон куриный, петрушка зелень, укроп зелень, лимонная кислота, приправа перец душистый горошек, приправа перец черный горошек, приправа лавровый лист",
            unit: "г",
            allergens: []
          },
          {
            id: "bulon-kurinyy-s-zelenyu-i-grenkami",
            weight: "250/20",
            name: "Бульон куриный с зеленью и гренками",
            category: "soups",
            price: 72,
            nutrition: {
              protein: 2.89,
              fat: 1.56,
              carbs: 8.03
            },
            ingredients: "Бульон куриный, укроп, гренки пшеничные",
            unit: "г",
            allergens: []
          },
          {
            id: "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom",
            weight: "100",
            name: "Филе куриное, запеченное с ветчиной под сыром",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 24.68,
              fat: 22.52,
              carbs: 4.31
            },
            ingredients: "куриное филе, ветчина, масло растительное, майонез, сыр, мука пшеничная, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "kotleta-poltavskaya",
            weight: "90",
            name: "Котлета «Полтавская»",
            category: "mains",
            price: 175,
            nutrition: {
              protein: 16.66,
              fat: 18.79,
              carbs: 12.59
            },
            ingredients: "свинина б/к, куриное филе, куриное бедро б/к, молоко 3,2%, хлеб белый, масло растительное, сухари панировочные, соль приправа, чеснок очищенный, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "file-kurinoe-otvarnoe-s-ovoshchami",
            weight: "100",
            name: "Филе куриное отварное с овощами",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 24.83,
              fat: 11.1,
              carbs: 2.13
            },
            ingredients: "куриное филе, смесь овощная с/м, масло растительное, соль приправа, петрушка зелень, приправа паприка, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "steyk-iz-svininy-na-grile",
            weight: "100",
            name: "Стейк из свинины на гриле",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 24.09,
              fat: 32.58,
              carbs: 1
            },
            ingredients: "свинина б/к, масло растительное, соус соевый, приправа для мяса, розмарин, соль приправа, чеснок очищенный, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "gorbusha-zapechennaya-s-ovoshchami-i-syrom",
            weight: "100",
            name: "Горбуша запеченная с овощами и сыром",
            category: "mains",
            price: 220,
            nutrition: {
              protein: 22.6,
              fat: 16.63,
              carbs: 5.92
            },
            ingredients: "Мука пшеничная, масло растительное, смесь овощная с/м, сыр Моцарелла тёртый п/ф, соль приправа, приправа перец чёрный молотый, соус «Бешамель» п/ф, горбуша в соевом соусе п/ф",
            unit: "г",
            allergens: []
          },
          {
            id: "zharkoe-iz-kartofelya-s-gribami",
            weight: "250",
            name: "Жаркое из картофеля с грибами",
            category: "mains",
            price: 160,
            nutrition: {
              protein: 5.27,
              fat: 13.37,
              carbs: 42.4
            },
            ingredients: "картофель очищенный, грибы шампиньоны с/м, морковь, лук репчатый очищенный, масло растительное, томат-паста, соль приправа, бульон овощной, петрушка зелень, бульон грибной, приправа перец черный молотый, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-lapsha-soba-so-svininoy-i-sousom-teriyaki",
            weight: "250",
            name: "Лапша соба со свининой и соусом терияки",
            category: "mains",
            price: 270,
            nutrition: {
              protein: 18.95,
              fat: 30.2,
              carbs: 48.45
            },
            ingredients: "свинина б/к, лапша гречневая, морковь очищенная, соус соевый, масло растительное, кабачки свежие, лук репчатый очищенный, соус терияки, перец свежий болгарский, салат китайский, сельдерей (стебли) зелень, соль приправа, крахмал кукурузный, лук зеленый, приправа перец черный горошек, имбирь корень, кунжут, масло кунжутное, чеснок очищенный",
            unit: "г",
            allergens: []
          },
          {
            id: "pechen-govyazhya-po-stroganovski",
            weight: "75/50",
            name: "Печень говяжья по-строгановски",
            category: "mains",
            price: 155,
            nutrition: {
              protein: 23.01,
              fat: 20.59,
              carbs: 12.44
            },
            ingredients: "говяжья печень, молоко 3,2%, масло растительное, лук репчатый очищенный, масло сливочное, мука пшеничная, соус соевый, соль приправа, сахар вес., приправа перец черный молотый, приправа лавровый лист, сметана продукт 20%",
            unit: "г",
            allergens: []
          },
          {
            id: "grechka-otvarnaya",
            weight: "150",
            name: "Гречка отварная",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 9.07,
              fat: 7.36,
              carbs: 44.92
            },
            ingredients: "крупа гречневая, масло растительное, соль приправа",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kartofel-bebi-zapechennyy",
            weight: "150",
            name: "Картофель бэби запеченный",
            category: "sides",
            price: 50,
            nutrition: {
              protein: 4.17,
              fat: 10.94,
              carbs: 33.22
            },
            ingredients: "картофель мини (бэби), масло растительное, соль приправа, укроп зелень, чеснок, приправа паприка, приправа перец черный молотый, розмарин",
            unit: "г",
            allergens: [],
            photoId: "zapechennyy-kartofel-bebi"
          },
          {
            id: "shab-ptitim-s-ovoshchami",
            weight: "150",
            name: "Птитим с овощами",
            category: "sides",
            price: 70,
            nutrition: {
              protein: 7.56,
              fat: 3.76,
              carbs: 40.38
            },
            ingredients: "макароны птитим, морковь очищенная, лук репчатый очищенный, перец свежий болгарский, масло растительное, соль приправа, приправа перец черный молотый, чеснок очищенный",
            unit: "г",
            allergens: []
          },
          {
            id: "kapusta-tushenaya",
            weight: "150",
            name: "Капуста тушёная",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 3.15,
              fat: 11.6,
              carbs: 12.35
            },
            ingredients: "капуста белокочанная очищенная, лук репчатый очищенный, морковь очищенная, масло растительное, томат-паста, сахар вес., соль приправа, приправа лавровый лист, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "napitok-iz-plodov-shipovnika",
            weight: "200",
            name: "Напиток из плодов шиповника",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.52,
              fat: 0.2,
              carbs: 22.24
            },
            ingredients: "Чай пакетированный, сахар, вода",
            unit: "мл",
            allergens: []
          },
          {
            id: "shab-kompot-iz-vishni-s-m",
            weight: "200",
            name: "Компот из вишни с/м",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.16,
              fat: 0.04,
              carbs: 22.16
            },
            ingredients: "вишня с/м, сахар вес., лимонная кислота",
            unit: "мл",
            allergens: [],
            photoId: "kompot-iz-vishni"
          },
          {
            id: "shab-chay-chernyy-chay-zelenyy-pak-0-02-g",
            weight: "200",
            name: "Чай черный/ чай зеленый (пак 0,02 г.)",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            ingredients: "чай пакетированный, сахар, вода; tea bags, sugar, water",
            unit: "мл",
            allergens: [],
            photoId: "chay-v-assortimente"
          },
          {
            id: "shab-wheat-bread-two",
            weight: "20",
            name: "Хлеб пшеничный (2 кус)",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 7.05,
              fat: 2.09,
              carbs: 51.4
            },
            ingredients: "хлеб пшеничный",
            unit: "г",
            allergens: [],
            photoId: "wheat-bread"
          },
          {
            id: "shab-rye-bread-two",
            weight: "20",
            name: "Хлеб ржаной (2 кус)",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 6.6,
              fat: 1.1,
              carbs: 41
            },
            ingredients: "хлеб ржаной",
            unit: "г",
            allergens: [],
            photoId: "rye-bread"
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "shab-salat-vitaminnyy-s-zelenym-goroshkom"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-iz-tomatov-i-bolgarskogo-pertsa",
                  "bulon-kurinyy-s-zelenyu-i-grenkami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-poltavskaya"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-otvarnaya"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "napitok-iz-plodov-shipovnika",
                  "shab-kompot-iz-vishni-s-m"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-grecheskiy-s-syrom-brynza",
                  "shab-salat-vitaminnyy-s-zelenym-goroshkom",
                  "shab-salat-studencheskiy-s-vetchinoy",
                  "salat-krabovyy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-iz-tomatov-i-bolgarskogo-pertsa",
                  "shchi-zelenye-so-shpinatom-i-kuritsey",
                  "bulon-kurinyy-s-zelenyu-i-grenkami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom",
                  "kotleta-poltavskaya",
                  "steyk-iz-svininy-na-grile",
                  "zharkoe-iz-kartofelya-s-gribami",
                  "pechen-govyazhya-po-stroganovski"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-otvarnaya",
                  "shab-ptitim-s-ovoshchami",
                  "kapusta-tushenaya"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "napitok-iz-plodov-shipovnika",
                  "shab-kompot-iz-vishni-s-m"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-26",
        weekday: "Четверг",
        items: [
          {
            id: "shab-sendvich-s-kuritsey",
            weight: "180",
            name: "Сэндвич с курицей",
            category: "breakfast",
            price: 216,
            nutrition: {
              protein: 20.86,
              fat: 21.44,
              carbs: 40.68
            },
            ingredients: "хлеб Харрис, филе куриное запеч, сыр, кетчуп, майонез, салат айсберг, помидоры",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sendvich-s-vetchinoy-i-syrom",
            weight: "150",
            name: "Сэндвич с ветчиной и сыром",
            category: "breakfast",
            price: 204,
            nutrition: {
              protein: 15.16,
              fat: 21.56,
              carbs: 40.29
            },
            ingredients: "хлеб Харрис, ветчина, огурцы, кетчуп, майонез, салат айсберг, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-breakfast-salat-tsezar-s-kuritsey",
            weight: "200",
            name: "Салат Цезарь с курицей",
            category: "breakfast",
            price: 240,
            nutrition: {
              protein: 15.64,
              fat: 16.14,
              carbs: 12.8
            },
            ingredients: "сыр, филе куриное, гренки пшеничные, салат айсберг, томаты, соус цезарь",
            unit: "г",
            allergens: [],
            photoId: "salat-tsezar-s-kuritsey"
          },
          {
            id: "shab-breakfast-salat-grecheskiy-s-syrom-brynza",
            weight: "200",
            name: "Салат «Греческий» с сыром брынза",
            category: "breakfast",
            price: 200,
            nutrition: {
              protein: 3.46,
              fat: 13.64,
              carbs: 7.06
            },
            ingredients: "помидоры, огурцы, сыр брынза, перец болгарский, салат айсберг, лук красный, орегано, маслины, масло раст, соус соевый,чеснок, лимон",
            unit: "г",
            allergens: [],
            photoId: "salat-grecheskiy-s-syrom-brynza"
          },
          {
            id: "shab-fruktovyy-stakanchik",
            weight: "250",
            name: "Фруктовый стаканчик",
            category: "breakfast",
            price: 192,
            nutrition: {
              protein: 1.53,
              fat: 0.85,
              carbs: 22.88
            },
            ingredients: "груша, киви, яблоки, мандарин, лимонный сок, мята",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kasha-druzhba-molochnaya",
            weight: "200/10",
            name: "Каша «Дружба» молочная",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 6.54,
              fat: 9.08,
              carbs: 28.88
            },
            ingredients: "крупа рис, пшено, вода, молоко 3,2%, сахар, соль, масло сливочное",
            unit: "г",
            allergens: []
          },
          {
            id: "kasha-ovsyanaya-na-vode-s-yagodami",
            weight: "200",
            name: "Каша овсяная на воде с ягодами",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 3.74,
              fat: 1.8,
              carbs: 26.28
            },
            ingredients: "Крупа геркулес, вода, соль, сахар, ягодная смесь с/м",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-tost-s-vetchinoy-i-yaytsom",
            weight: "120",
            name: "Тост с ветчиной и яйцом",
            category: "breakfast",
            price: 102,
            nutrition: {
              protein: 14.9,
              fat: 23.08,
              carbs: 20.54
            },
            ingredients: "Хлеб Харрис, майонез, кетчуп, яйцо, ветчина из индейки, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kesadilya-s-vetchinoy-i-syrom",
            weight: "170",
            name: "Кесадилья с ветчиной и сыром",
            category: "breakfast",
            price: 156,
            nutrition: {
              protein: 10.82,
              fat: 34.72,
              carbs: 41.56
            },
            ingredients: "Тортилья пшеничная, майонез, кетчуп, ветчина, помидоры, сыр",
            unit: "г",
            allergens: [],
            photoId: "kesadilya-s-vetchinoy-syrom-pomidorami"
          },
          {
            id: "shab-sosiska-kurinaya-gril",
            weight: "70",
            name: "Сосиска куриная гриль",
            category: "breakfast",
            price: 144,
            nutrition: {
              protein: 12.16,
              fat: 14.4,
              carbs: 0.76
            },
            ingredients: "Сосиска куриная",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-blinchik-s-vishney",
            weight: "55",
            name: "Блинчик с вишней",
            category: "breakfast",
            price: 55,
            nutrition: {
              protein: 2.43,
              fat: 23.66,
              carbs: 20.74
            },
            ingredients: "блины из пшеничной муки с вишневой начинкой замороженные, масло растит",
            unit: "г",
            allergens: [],
            photoId: "bliny-s-vishney"
          },
          {
            id: "shab-syrnik-tvorozhnyy",
            weight: "70",
            name: "Сырник творожный",
            category: "breakfast",
            price: 65,
            nutrition: {
              protein: 10.15,
              fat: 5.52,
              carbs: 16.27
            },
            ingredients: "Сырники п/ф с/м, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-naggetsy-kurinye",
            weight: "120",
            name: "Наггетсы куриные",
            category: "breakfast",
            price: 160,
            nutrition: {
              protein: 15,
              fat: 31.97,
              carbs: 27
            },
            ingredients: "масло раст, п/ф нагетсы куриные",
            unit: "г",
            allergens: []
          },
          {
            id: "pitstsa-domashnyaya",
            weight: "115",
            name: "Пицца «Домашняя»",
            category: "breakfast",
            price: 120,
            nutrition: {
              protein: 6.32,
              fat: 16.82,
              carbs: 25.18
            },
            ingredients: "основа для пиццы с/м, кетчуп, майонез, ветчина, перец болгарский, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-stroynost",
            weight: "100",
            name: "Салат «Стройность»",
            category: "salads",
            price: 75,
            nutrition: {
              protein: 0.86,
              fat: 11.84,
              carbs: 8.15
            },
            ingredients: "морковь очищенная, сельдерей (стебли) зелень, яблоки свежий, ананас консер., масло растительное, соус соевый, соль приправа, петрушка зелень, лимон свежий, сахар вес., приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-iz-kabachkov-marinovannykh",
            weight: "100",
            name: "Салат из кабачков маринованных",
            category: "salads",
            price: 80,
            nutrition: {
              protein: 0.68,
              fat: 5.31,
              carbs: 7.11
            },
            ingredients: "кабачки свежие, масло растительное, уксус 9%, сахар вес., соль приправа, петрушка зелень, чеснок очищенный",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-aleksandr",
            weight: "100",
            name: "Салат «Александр»",
            category: "salads",
            price: 105,
            nutrition: {
              protein: 3.37,
              fat: 13.14,
              carbs: 5.92
            },
            ingredients: "картофель очищенный, ветчина, майонез, морковь по-корейски, огурцы свежий, салат китайский, соль приправа, укроп зелень, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-seld-pod-shuboy",
            weight: "100",
            name: "Салат «Сельдь под шубой»",
            category: "salads",
            price: 110,
            nutrition: {
              protein: 4.96,
              fat: 17.62,
              carbs: 7.56
            },
            ingredients: "свекла очищенная, картофель очищенный, майонез, филе сельдь с/с, морковь очищенная, яйцо, лук репчатый очищенный, соль приправа",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sup-ovoshchnoy-s-tsvetnoy-kapustoy",
            weight: "250",
            name: "Суп овощной с цветной капустой",
            category: "soups",
            price: 90,
            nutrition: {
              protein: 2.07,
              fat: 11.7,
              carbs: 11.68
            },
            ingredients: "картофель очищенный, капуста цветная с/м, томаты кубик с/м, лук репчатый очищенный, морковь очищенная, масло растительное, горошек зеленый конс., бульон овощной, петрушка зелень, укроп зелень, соль приправа, приправа лавровый лист, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "bulon-govyazhiy-s-zelenyu-i-grenkami",
            weight: "250",
            name: "Бульон говяжий с зеленью и гренками",
            category: "soups",
            price: 72,
            nutrition: {
              protein: 3.38,
              fat: 1.47,
              carbs: 7.71
            },
            ingredients: "Бульон говжий, перец черный молотый, соль, лавровый лист",
            unit: "г",
            allergens: []
          },
          {
            id: "sup-gorokhovyy-s-kopchenostyami",
            weight: "250",
            name: "Суп гороховый с копченостями",
            category: "soups",
            price: 105,
            nutrition: {
              protein: 9.68,
              fat: 11.43,
              carbs: 22.45
            },
            ingredients: "картофель очищенный, горох колотый, бекон с/к, морковь очищенная, лук репчатый очищенный, масло растительное, петрушка зелень, соль приправа, приправа лавровый лист, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "file-kurinoe-v-klyare",
            weight: "100",
            name: "Филе куриное в кляре",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 24.8,
              fat: 16.16,
              carbs: 15.55
            },
            ingredients: "куриное филе, мука пшеничная, молоко 3,2%, масло фритюрное, яйцо, масло растительное, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "kotleta-po-milanski",
            weight: "90",
            name: "Котлета по-милански",
            category: "mains",
            price: 175,
            nutrition: {
              protein: 16.72,
              fat: 18.02,
              carbs: 6.74
            },
            ingredients: "свинина б/к, куриное филе, куриное бедро б/к, лук репчатый очищенный, сухари панировочные, хлеб белый, масло растительное, яйцо, молоко 3,2%, соль приправа, приправа перец черный молотый, приправа базилик, приправа орегано, приправа чеснок сушеный",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-svinina-zapechennaya-so-shpinatom-i-yaytsom",
            weight: "100",
            name: "Свинина запеченная со шпинатом и яйцом",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 18.78,
              fat: 35.97,
              carbs: 4.51
            },
            ingredients: "свинина б/к, шпинат с/м, майонез, масло растительное, сыр, яйцо, мука пшеничная, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "yazyk-otvarnoy",
            weight: "80",
            name: "Язык отварной",
            category: "mains",
            price: 240,
            nutrition: {
              protein: 27.32,
              fat: 20.59,
              carbs: 4.38
            },
            ingredients: "Язык отварной",
            unit: "г",
            allergens: []
          },
          {
            id: "mintay-zapechennyy-s-brokkoli-i-syrom",
            weight: "100",
            name: "Минтай запеченный с брокколи и сыром",
            category: "mains",
            price: 210,
            nutrition: {
              protein: 17.41,
              fat: 13.96,
              carbs: 5.46
            },
            ingredients: "филе минтая, капуста брокколи с/м, масло растительное, сыр, молоко 3,2%, мука пшеничная, соль приправа, масло сливочное, приправа перец черный молотый, сахар вес",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-lapsha-soba-s-ovoshchami-200g",
            weight: "200",
            name: "Лапша соба с овощами 200г",
            category: "mains",
            price: 150,
            nutrition: {
              protein: 9.9,
              fat: 21.14,
              carbs: 56.68
            },
            ingredients: "лапша гречневая, соус терияки, лук репчатый очищенный, морковь очищенная, масло растительное, перец свежий болгарский, фасоль стручковая с/м, соль приправа, чеснок очищенный, кунжут, бульон овощной, имбирь корень, приправа перец черный молотый",
            unit: "г",
            allergens: [],
            photoId: "lapsha-soba-s-ovoshchami"
          },
          {
            id: "shab-pasta-s-kuritsey-i-brokkoli",
            weight: "200",
            name: "Паста с курицей и брокколи",
            category: "mains",
            price: 180,
            nutrition: {
              protein: 10.08,
              fat: 10.83,
              carbs: 18.2
            },
            ingredients: "куриное филе, сливки 22%, макароны спагетти, лук репчатый очищенный, морковь очищенная, капуста брокколи с/м, перец с/м, масло растительное, крахмал картофельный, приправа для курицы, соус соевый, приправа хмели-сунели, соль приправа, чеснок очищенный, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "svinina-po-kitayski",
            weight: "50/75",
            name: "Свинина по-китайски",
            category: "mains",
            price: 180,
            nutrition: {
              protein: 15,
              fat: 31.19,
              carbs: 10.36
            },
            ingredients: "свинина б/к, грибы шампиньоны, масло растительное, лук репчатый очищенный, морковь очищенная, перец свежий болгарский, соус соевый, салат китайский, горошек зеленый с/м, крахмал картофельный, имбирь корень, чеснок очищенный, соль приправа, бульон овощной, лук зеленый, кунжут, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "ris-s-karri",
            weight: "150",
            name: "Рис с карри",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 4.23,
              fat: 10.63,
              carbs: 42.77
            },
            ingredients: "крупа рис пропар., масло растительное, приправа карри, соль приправа",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kartofel-zharenyy-pushkin",
            weight: "150",
            name: "Картофель жареный «Пушкин»",
            category: "sides",
            price: 70,
            nutrition: {
              protein: 3.96,
              fat: 10.77,
              carbs: 32.19
            },
            ingredients: "картофель очищенный, масло фритюрное, соль приправа, петрушка зелень, укроп зелень",
            unit: "г",
            allergens: []
          },
          {
            id: "kabachki-zharenye-s-pertsem-i-pomidorami",
            weight: "150",
            name: "Кабачки жареные с перцем и помидорами",
            category: "sides",
            price: 130,
            nutrition: {
              protein: 1.92,
              fat: 16.83,
              carbs: 12.03
            },
            ingredients: "кабачки свежие, масло растительное, лук репчатый очищенный, морковь очищенная, помидоры свежие, перец свежий болгарский, чеснок очищенный, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "pasta",
            weight: "150",
            name: "Макароны отварные",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 7.5,
              fat: 10.74,
              carbs: 54
            },
            ingredients: "макароны вес., масло растительное, соль приправа",
            unit: "г",
            allergens: []
          },
          {
            id: "kompot-iz-yablok",
            weight: "200",
            name: "Компот из яблок",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.14,
              fat: 0.14,
              carbs: 23.42
            },
            ingredients: "яблоки свежий, сахар вес., лимонная кислота",
            unit: "мл",
            allergens: []
          },
          {
            id: "kompot-iz-klubniki",
            weight: "200",
            name: "Компот из клубники",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.28,
              fat: 0.1,
              carbs: 25.5
            },
            ingredients: "Клубника с/м, Сахар вес., Лимонная кислота, *Вода для блюд",
            unit: "мл",
            allergens: []
          },
          {
            id: "shab-chay-chernyy-chay-zelenyy-pak-0-02-g",
            weight: "200",
            name: "Чай черный/ чай зеленый (пак 0,02 г.)",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            ingredients: "чай пакетированный, сахар, вода; tea bags, sugar, water",
            unit: "мл",
            allergens: [],
            photoId: "chay-v-assortimente"
          },
          {
            id: "shab-wheat-bread-two",
            weight: "20",
            name: "Хлеб пшеничный 2 кус.",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 7.05,
              fat: 2.09,
              carbs: 51.4
            },
            ingredients: "хлеб пшеничный; wheat bread",
            unit: "г",
            allergens: [],
            photoId: "wheat-bread"
          },
          {
            id: "shab-rye-bread-two",
            weight: "20",
            name: "Хлеб ржаной 2 кус.",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 6.6,
              fat: 1.1,
              carbs: 41
            },
            ingredients: "хлеб ржаной; rye bread",
            unit: "г",
            allergens: [],
            photoId: "rye-bread"
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "shab-salat-iz-kabachkov-marinovannykh"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-ovoshchnoy-s-tsvetnoy-kapustoy",
                  "bulon-govyazhiy-s-zelenyu-i-grenkami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "kotleta-po-milanski"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "pasta"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yablok",
                  "kompot-iz-klubniki"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "shab-salat-stroynost",
                  "shab-salat-iz-kabachkov-marinovannykh",
                  "shab-salat-aleksandr",
                  "salat-seld-pod-shuboy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-ovoshchnoy-s-tsvetnoy-kapustoy",
                  "bulon-govyazhiy-s-zelenyu-i-grenkami",
                  "sup-gorokhovyy-s-kopchenostyami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "file-kurinoe-v-klyare",
                  "kotleta-po-milanski",
                  "shab-svinina-zapechennaya-so-shpinatom-i-yaytsom",
                  "mintay-zapechennyy-s-brokkoli-i-syrom"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "ris-s-karri",
                  "shab-kartofel-zharenyy-pushkin",
                  "pasta"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yablok",
                  "kompot-iz-klubniki"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-27",
        weekday: "Пятница",
        items: [
          {
            id: "shab-sendvich-s-vetchinoy-i-syrom",
            weight: "150",
            name: "Сэндвич с ветчиной и сыром",
            category: "breakfast",
            price: 204,
            nutrition: {
              protein: 15.16,
              fat: 21.56,
              carbs: 40.29
            },
            ingredients: "хлеб Харрис, ветчина, огурцы, кетчуп, майонез, салат айсберг, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-breakfast-salat-tsezar-s-kuritsey",
            weight: "200",
            name: "Салат Цезарь с курицей",
            category: "breakfast",
            price: 240,
            nutrition: {
              protein: 15.64,
              fat: 16.14,
              carbs: 12.8
            },
            ingredients: "сыр, филе куриное, гренки пшеничные, салат айсберг, томаты, соус цезарь",
            unit: "г",
            allergens: [],
            photoId: "salat-tsezar-s-kuritsey"
          },
          {
            id: "shab-fruktovyy-stakanchik",
            weight: "250",
            name: "Фруктовый стаканчик",
            category: "breakfast",
            price: 192,
            nutrition: {
              protein: 1.53,
              fat: 0.85,
              carbs: 22.88
            },
            ingredients: "груша, киви, яблоки, мандарин, лимонный сок, мята",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kasha-druzhba-molochnaya",
            weight: "200/10",
            name: "Каша «Дружба» молочная",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 6.54,
              fat: 9.08,
              carbs: 28.88
            },
            ingredients: "крупа рис, пшено, вода, молоко 3,2%, сахар, соль, масло сливочное",
            unit: "г",
            allergens: []
          },
          {
            id: "achuchuk",
            weight: "100",
            name: "Салат «Ачучук» с мятой",
            category: "salads",
            price: 80,
            nutrition: {
              protein: 1.15,
              fat: 10.2,
              carbs: 4.12
            },
            ingredients: "помидоры свежие, масло растительное, лук красный очищенный, кинза зелень, мята зелень, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-pomidory-s-syrom-po-tatarski",
            weight: "100",
            name: "Помидоры с сыром по-татарски",
            category: "salads",
            price: 110,
            nutrition: {
              protein: 5.22,
              fat: 16.41,
              carbs: 2.88
            },
            ingredients: "помидоры свежие, майонез, сыр, укроп зелень, соль приправа, масло растительное, чеснок очищенный",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-pokrovskiy",
            weight: "100",
            name: "Салат «Покровский»",
            category: "salads",
            price: 86,
            nutrition: {
              protein: 4.9,
              fat: 13.47,
              carbs: 10.68
            },
            ingredients: "перец свежий болгарский, салат китайский, крупа фасоль красная, масло растительное, соль приправа, петрушка зелень, лимон свежий, чеснок очищенный, приправа паприка, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-berlinskiy",
            weight: "100",
            name: "Салат «Берлинский»",
            category: "salads",
            price: 105,
            nutrition: {
              protein: 4.58,
              fat: 12.9,
              carbs: 5.03
            },
            ingredients: "картофель очищенный, ветчина, огурцы свежий, салат китайский, майонез, яйцо, соль приправа, петрушка зелень",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-nesvizhskiy",
            weight: "100",
            name: "Салат «Несвижский»",
            category: "salads",
            price: 96,
            nutrition: {
              protein: 4.26,
              fat: 13.44,
              carbs: 9.01
            },
            ingredients: "свекла очищенная, картофель очищенный, морковь очищенная, филе сельдь с/с, майонез, лук репчатый очищенный, соль приправа, петрушка зелень, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-sup-polevoy-s-pshenom",
            weight: "250",
            name: "Суп «Полевой» с пшеном",
            category: "soups",
            price: 90,
            nutrition: {
              protein: 2.63,
              fat: 2.65,
              carbs: 15.02
            },
            ingredients: "морковь очищенная, лук репчатый очищенный, картофель очищенный, томаты кубик с/м, перец с/м, крупа пшено, масло растительное, бульон овощной, укроп зелень, соль приправа, приправа лавровый лист, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "borscht",
            weight: "250",
            name: "Борщ «Армейский» с говядиной",
            category: "soups",
            price: 120,
            nutrition: {
              protein: 6.83,
              fat: 9.25,
              carbs: 14.88
            },
            ingredients: "свекла очищенная, капуста белокочанная очищенная, картофель очищенный, говядина б/к, морковь очищенная, лук репчатый очищенный, перец с/м, масло растительное, томат-паста, сахар вес., уксус 9%, соль приправа, укроп зелень, чеснок очищенный, бульон говяжий, приправа лавровый лист, приправа перец черный молотый, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "chicken-noodles",
            weight: "250",
            name: "Бульон куриный с яичной лапшой",
            category: "soups",
            price: 75,
            nutrition: {
              protein: 2.1,
              fat: 1.24,
              carbs: 3.93
            },
            ingredients: "Бульон куриный, лапша яичная",
            unit: "г",
            allergens: []
          },
          {
            id: "turkey-julienne",
            weight: "100",
            name: "Филе индейки под грибным жюльеном",
            category: "mains",
            price: 210,
            nutrition: {
              protein: 22.74,
              fat: 17.25,
              carbs: 5.79
            },
            ingredients: "индейка филе, грибы шампиньоны, масло растительное, сыр, молоко 3,2%, мука пшеничная, лук репчатый очищенный, сливки 22%, соль приправа, масло сливочное, приправа перец черный молотый, бульон грибной, сахар вес",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kotleta-rybnaya-nezhenka",
            weight: "90",
            name: "Котлета рыбная «Неженка»",
            category: "mains",
            price: 175,
            nutrition: {
              protein: 16.12,
              fat: 17.35,
              carbs: 10.35
            },
            ingredients: "филе минтая, куриное шаурма б/к, филе горбуши, сыр, хлеб белый, лук репчатый очищенный, масло растительное, сухари панировочные, яйцо, майонез, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "moscow-cutlet",
            weight: "90",
            name: "Котлета Московская",
            category: "mains",
            price: 175,
            nutrition: {
              protein: 16.73,
              fat: 16.72,
              carbs: 13.23
            },
            ingredients: "свинина б/к, куриное филе, хлеб белый, масло растительное, лук репчатый очищенный, сухари панировочные, чеснок очищенный, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "bedro-kurinoe-otvarnoe",
            weight: "100",
            name: "Бедро куриное отварное",
            category: "mains",
            price: 195,
            nutrition: {
              protein: 28.62,
              fat: 15.74,
              carbs: 0.25
            },
            ingredients: "куриное бедро б/к, соль приправа, укроп зелень, приправа перец душистый горошек, приправа перец черный горошек, приправа лавровый лист",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-svinina-pod-kartofelnoy-shubkoy",
            weight: "100",
            name: "Свинина под картофельной шубкой",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 17.79,
              fat: 31.9,
              carbs: 8.44
            },
            ingredients: "свинина б/к, картофель очищенный, масло растительное, майонез, лук репчатый очищенный, мука пшеничная, сыр, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "kurinye-serdechki-v-slivochnom-souse",
            weight: "75/50",
            name: "Куриные сердечки в сливочном соусе",
            category: "mains",
            price: 170,
            nutrition: {
              protein: 22.14,
              fat: 21.81,
              carbs: 6.66
            },
            ingredients: "куриное сердце, лук репчатый очищенный, молоко 3,2%, сливки 22%, масло растительное, мука пшеничная, морковь очищенная, соль приправа, бульон овощной, сахар вес., приправа перец черный молотый, приправа лавровый лист, приправа перец душистый горошек, приправа перец черный горошек",
            unit: "г",
            allergens: []
          },
          {
            id: "green-lobio",
            weight: "150",
            name: "Лобио из зеленой фасоли",
            category: "mains",
            price: 150,
            nutrition: {
              protein: 3.88,
              fat: 6.54,
              carbs: 12.21
            },
            ingredients: "фасоль стручковая с/м, морковь очищенная, лук репчатый очищенный, томат-паста, перец с/м, масло растительное, соль приправа, сахар вес., бульон овощной, кинза зелень, приправа хмели-сунели, приправа перец черный молотый, чеснок очищенный",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kasha-perlovaya-s-ovoshchami",
            weight: "150",
            name: "Каша перловая с овощами",
            category: "sides",
            price: 60,
            nutrition: {
              protein: 4.59,
              fat: 2.01,
              carbs: 36.55
            },
            ingredients: "крупа перловая, морковь очищенная, лук репчатый очищенный, масло растительное, соль приправа, бульон овощной",
            unit: "г",
            allergens: []
          },
          {
            id: "vegetable-saute",
            weight: "150",
            name: "Соте из овощей",
            category: "sides",
            price: 120,
            nutrition: {
              protein: 2.29,
              fat: 20.43,
              carbs: 13.1
            },
            ingredients: "баклажаны свежие, кабачки свежие, морковь очищенная, перец свежий болгарский, лук репчатый очищенный, помидоры свежие, томаты кубик с/м, масло растительное, соль приправа, сахар вес., петрушка зелень, чеснок очищенный, приправа паприка, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "dill-potatoes",
            weight: "150",
            name: "Картофель отварной с зеленью",
            category: "sides",
            price: 70,
            nutrition: {
              protein: 3.51,
              fat: 10.68,
              carbs: 28.44
            },
            ingredients: "картофель очищенный, масло растительное, соль приправа, укроп зелень",
            unit: "г",
            allergens: []
          },
          {
            id: "spagetti-otvarnye",
            weight: "150",
            name: "Спагетти отварные",
            category: "sides",
            price: 70,
            nutrition: {
              protein: 4.2,
              fat: 3.75,
              carbs: 30.24
            },
            ingredients: "Макароны спагетти, соль приправа, масло растительное",
            unit: "г",
            allergens: []
          },
          {
            id: "kompot-iz-sukhofruktov",
            weight: "200",
            name: "Компот из сухофруктов",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 5.15,
              fat: 8.64,
              carbs: 38.23
            },
            ingredients: "Компотная смесь из сухофруктов, Сахар вес., Лимонная кислота, *Вода для блюд",
            unit: "мл",
            allergens: []
          },
          {
            id: "kompot-iz-yagodnoy-smesi",
            weight: "200",
            name: "Компот из ягодной смеси",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.56,
              fat: 0.08,
              carbs: 24.26
            },
            ingredients: "ягодная смесь с/м, сахар вес., лимонная кислота",
            unit: "мл",
            allergens: []
          },
          {
            id: "shab-chay-chernyy-chay-zelenyy-pak-0-02-g",
            weight: "200",
            name: "Чай черный/ чай зеленый (пак 0,02 г.)",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            ingredients: "чай пакетированный, сахар, вода; tea bags, sugar, water",
            unit: "мл",
            allergens: [],
            photoId: "chay-v-assortimente"
          },
          {
            id: "shab-wheat-bread-two",
            weight: "20",
            name: "Хлеб пшеничный 2 кус.",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 7.05,
              fat: 2.09,
              carbs: 51.4
            },
            ingredients: "хлеб пшеничный; wheat bread",
            unit: "г",
            allergens: [],
            photoId: "wheat-bread"
          },
          {
            id: "shab-rye-bread-two",
            weight: "20",
            name: "Хлеб ржаной 2 кус.",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 6.6,
              fat: 1.1,
              carbs: 41
            },
            ingredients: "хлеб ржаной; rye bread",
            unit: "г",
            allergens: [],
            photoId: "rye-bread"
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-pokrovskiy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-polevoy-s-pshenom",
                  "chicken-noodles"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "shab-kasha-perlovaya-s-ovoshchami"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-sukhofruktov",
                  "kompot-iz-yagodnoy-smesi"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "achuchuk",
                  "salat-pokrovskiy",
                  "salat-berlinskiy",
                  "salat-nesvizhskiy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shab-sup-polevoy-s-pshenom",
                  "borscht",
                  "chicken-noodles"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "shab-kotleta-rybnaya-nezhenka",
                  "moscow-cutlet",
                  "shab-svinina-pod-kartofelnoy-shubkoy",
                  "kurinye-serdechki-v-slivochnom-souse"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "shab-kasha-perlovaya-s-ovoshchami",
                  "dill-potatoes",
                  "spagetti-otvarnye"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-sukhofruktov",
                  "kompot-iz-yagodnoy-smesi"
                ]
              }
            ]
          }
        ]
      },
      {
        date: "2026-11-28",
        weekday: "Суббота",
        items: [
          {
            id: "shab-kasha-druzhba-molochnaya",
            weight: "200/10",
            name: "Каша «Дружба» молочная",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 6.54,
              fat: 9.08,
              carbs: 28.88
            },
            ingredients: "крупа рис, пшено, вода, молоко 3,2%, сахар, соль, масло сливочное",
            unit: "г",
            allergens: []
          },
          {
            id: "kasha-ovsyanaya-na-vode-s-yagodami",
            weight: "200",
            name: "Каша овсяная на воде с ягодами",
            category: "breakfast",
            price: 54,
            nutrition: {
              protein: 3.74,
              fat: 1.8,
              carbs: 26.28
            },
            ingredients: "Крупа геркулес, вода, соль, сахар, ягодная смесь с/м",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-tost-s-vetchinoy-i-yaytsom",
            weight: "120",
            name: "Тост с ветчиной и яйцом",
            category: "breakfast",
            price: 102,
            nutrition: {
              protein: 14.9,
              fat: 23.08,
              carbs: 20.54
            },
            ingredients: "Хлеб Харрис, майонез, кетчуп, яйцо, ветчина из индейки, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kesadilya-s-vetchinoy-i-syrom",
            weight: "170",
            name: "Кесадилья с ветчиной и сыром",
            category: "breakfast",
            price: 156,
            nutrition: {
              protein: 10.82,
              fat: 34.72,
              carbs: 41.56
            },
            ingredients: "Тортилья пшеничная, майонез, кетчуп, ветчина, помидоры, сыр",
            unit: "г",
            allergens: [],
            photoId: "kesadilya-s-vetchinoy-syrom-pomidorami"
          },
          {
            id: "shab-sosiska-kurinaya-gril",
            weight: "70",
            name: "Сосиска куриная гриль",
            category: "breakfast",
            price: 144,
            nutrition: {
              protein: 12.16,
              fat: 14.4,
              carbs: 0.76
            },
            ingredients: "Сосиска куриная",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-blinchik-s-vishney",
            weight: "55",
            name: "Блинчик с вишней",
            category: "breakfast",
            price: 55,
            nutrition: {
              protein: 2.43,
              fat: 23.66,
              carbs: 20.74
            },
            ingredients: "блины из пшеничной муки с вишневой начинкой замороженные, масло растит",
            unit: "г",
            allergens: [],
            photoId: "bliny-s-vishney"
          },
          {
            id: "shab-syrnik-tvorozhnyy",
            weight: "70",
            name: "Сырник творожный",
            category: "breakfast",
            price: 65,
            nutrition: {
              protein: 10.15,
              fat: 5.52,
              carbs: 16.27
            },
            ingredients: "Сырники п/ф с/м, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-naggetsy-kurinye",
            weight: "120",
            name: "Наггетсы куриные",
            category: "breakfast",
            price: 160,
            nutrition: {
              protein: 15,
              fat: 31.97,
              carbs: 27
            },
            ingredients: "масло раст, п/ф нагетсы куриные",
            unit: "г",
            allergens: []
          },
          {
            id: "pitstsa-domashnyaya",
            weight: "115",
            name: "Пицца «Домашняя»",
            category: "breakfast",
            price: 120,
            nutrition: {
              protein: 6.32,
              fat: 16.82,
              carbs: 25.18
            },
            ingredients: "основа для пиццы с/м, кетчуп, майонез, ветчина, перец болгарский, сыр",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-iz-svekly-s-chernoslivom",
            weight: "100",
            name: "Салат из свеклы с черносливом",
            category: "salads",
            price: 75,
            nutrition: {
              protein: 0.19,
              fat: 0.54,
              carbs: 1.33
            },
            ingredients: "Свёкла отварная очищ. п/ф, чернослив, масло растительное, соль приправа, сахар вес",
            unit: "г",
            allergens: []
          },
          {
            id: "salat-kubanskiy-ovoshchnoy",
            weight: "100",
            name: "Салат «Кубанский» овощной",
            category: "salads",
            price: 80,
            nutrition: {
              protein: 4.9,
              fat: 13.47,
              carbs: 10.68
            },
            ingredients: "салат китайский, огурцы свежий, помидоры свежие, масло растительное, редис красный, лук зеленый, соль приправа, укроп зелень, чеснок очищенный",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-s-kuritsey-i-zharenymi-gribami",
            weight: "100",
            name: "Салат с курицей и жареными грибами",
            category: "salads",
            price: 105,
            nutrition: {
              protein: 4.58,
              fat: 12.9,
              carbs: 5.03
            },
            ingredients: "куриное филе, картофель очищенный, грибы шампиньоны, морковь очищенная, майонез, огурцы маринов. 3-6-9 см, яйцо, лук репчатый очищенный, соль приправа, масло растительное, петрушка зелень, соус соевый, приправа паприка, чеснок очищенный, приправа перец черный молотый, бульон грибной",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-salat-seld-po-dalnevostochnomu",
            weight: "100",
            name: "Салат сельдь по-дальневосточному",
            category: "salads",
            price: 105,
            nutrition: {
              protein: 4.26,
              fat: 13.44,
              carbs: 9.01
            },
            ingredients: "филе сельдь с/с, майонез, лук репчатый очищенный, яблоки свежий, лук красный очищенный, петрушка зелень, укроп зелень, соль приправа, уксус 9%, сахар вес",
            unit: "г",
            allergens: []
          },
          {
            id: "shchi-iz-svezhey-kapusty",
            weight: "250",
            name: "Щи из свежей капусты",
            category: "soups",
            price: 90,
            nutrition: {
              protein: 0.84,
              fat: 2.1,
              carbs: 4.46
            },
            ingredients: "Капуста б/к, картофель, лук репчатый, морковь, томатная паста, петрушка, чеснок, соль, перец, бульон овощной, масло раст",
            unit: "г",
            allergens: []
          },
          {
            id: "rassolnik-s-kuritsey",
            weight: "250",
            name: "Рассольник с курицей",
            category: "soups",
            price: 120,
            nutrition: {
              protein: 6.83,
              fat: 9.25,
              carbs: 14.88
            },
            ingredients: "картофель очищенный, куриное окорочка н/к, огурцы соленые, лук репчатый очищенный, морковь очищенная, крупа перловая, бульон куриный, соль приправа, укроп зелень, масло растительное, приправа перец душистый горошек, приправа перец черный горошек, приправа лавровый лист",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-bulon-ovoshchnoy-s-grenkami",
            weight: "250",
            name: "Бульон овощной с гренками",
            category: "soups",
            price: 72,
            nutrition: {
              protein: 5.22,
              fat: 3.13,
              carbs: 9.83
            },
            ingredients: "капуста белокочанная очищенная, лук репчатый очищенный, морковь очищенная, хлеб белый, петрушка зелень, масло растительное, бульон овощной, соль приправа, приправа паприка, чеснок очищенный, приправа лавровый лист, укроп зелень",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kotleta-osobaya-myasnaya",
            weight: "90",
            name: "Котлета особая мясная",
            category: "mains",
            price: 175,
            nutrition: {
              protein: 22.74,
              fat: 17.25,
              carbs: 5.79
            },
            ingredients: "свинина б/к, куриное филе, куриное бедро б/к, лук репчатый очищенный, молоко 3,2%, хлеб белый, масло растительное, сухари панировочные, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: [],
            photoId: "kotleta-myasnaya-osobaya"
          },
          {
            id: "shab-file-kurinoe-s-kabachkom",
            weight: "100",
            name: "Филе куриное с кабачком",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 16.12,
              fat: 17.35,
              carbs: 10.35
            },
            ingredients: "куриное филе, кабачки свежие, майонез, сыр моцарелла, масло растительное, мука пшеничная, кетчуп томат, соль приправа, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "bitochek-kurinyy-na-paru",
            weight: "100",
            name: "Биточек куриный на пару",
            category: "mains",
            price: 160,
            nutrition: {
              protein: 21.77,
              fat: 4.87,
              carbs: 10.74
            },
            ingredients: "Куриное филе, куриное бедро, хлеб белый, соль, перец черный",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-svinina-prazdnichnaya",
            weight: "90",
            name: "Свинина Праздничная",
            category: "mains",
            price: 190,
            nutrition: {
              protein: 17.79,
              fat: 31.9,
              carbs: 8.44
            },
            ingredients: "свинина б/к, майонез, масло растительное, ветчина, сыр, лук репчатый очищенный, мука пшеничная, перец свежий болгарский, соль приправа, петрушка зелень, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-rybnye-palochki-iz-treski-s-sousom-tartar-100-20g",
            weight: "100/20",
            name: "Рыбные палочки из трески с соусом «Тартар» 100/20г",
            category: "mains",
            price: 210,
            nutrition: {
              protein: 19.23,
              fat: 28.52,
              carbs: 48.52
            },
            ingredients: "филе трески, масло фритюрное, майонез, сухари панко, яйцо, огурцы маринов. 3-6-9 см, молоко 3,2%, соль приправа, оливки б/к, укроп зелень, приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "ovoshchnoe-ragu-s-kabachkami",
            weight: "250",
            name: "Овощное рагу с кабачками",
            category: "mains",
            price: 160,
            nutrition: {
              protein: 22.14,
              fat: 21.81,
              carbs: 6.66
            },
            ingredients: "картофель очищенный, кабачки свежие, морковь очищенная, лук репчатый очищенный, масло растительное, томат-паста, бульон овощной, соль приправа, петрушка зелень, чеснок очищенный, приправа перец черный горошек, приправа лавровый лист",
            unit: "г",
            allergens: []
          },
          {
            id: "kuritsa-v-slivochnom-souse",
            weight: "75/50",
            name: "Курица в сливочном соусе",
            category: "mains",
            price: 180,
            nutrition: {
              protein: 3.88,
              fat: 6.54,
              carbs: 12.21
            },
            ingredients: "куриное филе, молоко 3,2%, лук репчатый очищенный, сливки 22%, масло растительное, мука пшеничная, соль приправа, приправа для курицы, укроп зелень, бульон овощной, сахар вес., приправа перец черный молотый",
            unit: "г",
            allergens: []
          },
          {
            id: "grechka-s-gribami",
            weight: "150",
            name: "Гречка с грибами",
            category: "sides",
            price: 70,
            nutrition: {
              protein: 4.59,
              fat: 2.01,
              carbs: 36.55
            },
            ingredients: "крупа гречневая, грибы шампиньоны, лук репчатый очищенный, соль приправа, масло растительное, приправа перец черный молотый, бульон грибной",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kapusta-tsvetnaya-na-paru",
            weight: "150",
            name: "Капуста цветная на пару",
            category: "sides",
            price: 120,
            nutrition: {
              protein: 2.29,
              fat: 20.43,
              carbs: 13.1
            },
            ingredients: "капуста цветная с/м, масло растительное, соус соевый, соль приправа, укроп зелень, чеснок очищенный",
            unit: "г",
            allergens: []
          },
          {
            id: "shab-kartofel-po-derevenski-dolki",
            weight: "150",
            name: "Картофель по-деревенски дольки",
            category: "sides",
            price: 101,
            nutrition: {
              protein: 3.51,
              fat: 10.68,
              carbs: 28.44
            },
            ingredients: "картофель дольки в кожуре с/м, масло фритюрное, соль приправа, приправа паприка",
            unit: "г",
            allergens: [],
            photoId: "kartofel-po-derevenski-dolkami"
          },
          {
            id: "shab-makarony-s-syrom",
            weight: "150",
            name: "Макароны с сыром",
            category: "sides",
            price: 65,
            nutrition: {
              protein: 6.3,
              fat: 5.63,
              carbs: 45.36
            },
            ingredients: "макароны вес., сыр, масло растительное, соль приправа",
            unit: "г",
            allergens: []
          },
          {
            id: "kompot-iz-yagodnoy-smesi",
            weight: "200",
            name: "Компот из ягодной смеси",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.56,
              fat: 0.08,
              carbs: 24.26
            },
            ingredients: "ягодная смесь с/м, сахар вес., лимонная кислота",
            unit: "мл",
            allergens: []
          },
          {
            id: "shab-napitok-iz-oblepikhi",
            weight: "200",
            name: "Напиток из облепихи",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0.28,
              fat: 0.1,
              carbs: 25.5
            },
            ingredients: "сахар вес., облепиха с/м, лимонная кислота",
            unit: "мл",
            allergens: []
          },
          {
            id: "shab-chay-chernyy-chay-zelenyy-pak-0-02-g",
            weight: "200",
            name: "Чай черный/ чай зеленый (пак 0,02 г.)",
            category: "drinks",
            price: 40,
            nutrition: {
              protein: 0,
              fat: 0,
              carbs: 0
            },
            ingredients: "чай пакетированный, сахар, вода; tea bags, sugar, water",
            unit: "мл",
            allergens: [],
            photoId: "chay-v-assortimente"
          },
          {
            id: "shab-wheat-bread-two",
            weight: "20",
            name: "Хлеб пшеничный 2 кус.",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 7.05,
              fat: 2.09,
              carbs: 51.4
            },
            ingredients: "хлеб пшеничный; wheat bread",
            unit: "г",
            allergens: [],
            photoId: "wheat-bread"
          },
          {
            id: "shab-rye-bread-two",
            weight: "20",
            name: "Хлеб ржаной 2 кус.",
            category: "bread",
            price: 4,
            nutrition: {
              protein: 6.6,
              fat: 1.1,
              carbs: 41
            },
            ingredients: "хлеб ржаной; rye bread",
            unit: "г",
            allergens: [],
            photoId: "rye-bread"
          }
        ],
        sets: [
          {
            id: "fix",
            name: "Комплекс «Фикс»",
            price: 280,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-kubanskiy-ovoshchnoy"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shchi-iz-svezhey-kapusty",
                  "shab-bulon-ovoshchnoy-s-grenkami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "shab-kotleta-osobaya-myasnaya"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-s-gribami"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yagodnoy-smesi",
                  "shab-napitok-iz-oblepikhi"
                ]
              }
            ]
          },
          {
            id: "mix",
            name: "Комплекс «Микс»",
            price: 350,
            groups: [
              {
                category: "salads",
                name: "Салат",
                options: [
                  "salat-iz-svekly-s-chernoslivom",
                  "salat-kubanskiy-ovoshchnoy",
                  "shab-salat-s-kuritsey-i-zharenymi-gribami",
                  "shab-salat-seld-po-dalnevostochnomu"
                ]
              },
              {
                category: "soups",
                name: "Суп",
                options: [
                  "shchi-iz-svezhey-kapusty",
                  "rassolnik-s-kuritsey",
                  "shab-bulon-ovoshchnoy-s-grenkami"
                ]
              },
              {
                category: "mains",
                name: "Горячее",
                options: [
                  "shab-kotleta-osobaya-myasnaya",
                  "shab-file-kurinoe-s-kabachkom",
                  "shab-svinina-prazdnichnaya",
                  "kuritsa-v-slivochnom-souse"
                ]
              },
              {
                category: "sides",
                name: "Гарнир",
                options: [
                  "grechka-s-gribami",
                  "shab-kapusta-tsvetnaya-na-paru",
                  "shab-makarony-s-syrom"
                ]
              },
              {
                category: "drinks",
                name: "Напиток",
                options: [
                  "kompot-iz-yagodnoy-smesi",
                  "shab-napitok-iz-oblepikhi"
                ]
              }
            ]
          }
        ]
      }
    ]
  };

  // data/daily-specials.json
  var daily_specials_default = [
    {
      id: "cream-soup-yellow-lentils",
      name: "Крем-суп из жёлтой чечевицы с куркумой",
      category: "soups",
      photoId: "sup-pyure-ovoshchnoy",
      price: 95,
      weight: "250",
      unit: "г",
      ingredients: "чечевица жёлтая, картофель, морковь, репчатый лук, растительное масло, петрушка, куркума, соль",
      allergens: [],
      nutrition: { protein: 8.2, fat: 4.5, carbs: 25.6 }
    },
    {
      id: "chicken-mustard-cream",
      name: "Курица в сливочно-горчичном соусе с укропом",
      category: "mains",
      photoId: "kuritsa-v-slivochnom-souse",
      price: 185,
      weight: "160",
      unit: "г",
      ingredients: "куриное филе, сливки, репчатый лук, горчичный порошок, укроп, растительное масло, соль",
      allergens: ["Молоко", "Горчица"],
      nutrition: { protein: 24.8, fat: 9.1, carbs: 3.6 }
    },
    {
      id: "buckwheat-mushrooms-thyme",
      name: "Гречка с шампиньонами и тимьяном",
      category: "sides",
      photoId: "grechka-s-gribami",
      price: 75,
      weight: "150",
      unit: "г",
      ingredients: "гречневая крупа, шампиньоны, репчатый лук, растительное масло, тимьян, соль",
      allergens: [],
      nutrition: { protein: 5.6, fat: 4.2, carbs: 23.8 }
    },
    {
      id: "beet-salad-horseradish",
      name: "Свекольный салат с огурцом и хреном",
      category: "salads",
      photoId: "salat-iz-zapechennoy-svekly-s-ogurtsom",
      price: 78,
      weight: "100",
      unit: "г",
      ingredients: "запечённая свёкла, свежий огурец, тёртый хрен, укроп, подсолнечное масло, лимонный сок, соль",
      allergens: [],
      nutrition: { protein: 1.4, fat: 3.8, carbs: 7.9 }
    },
    {
      id: "pumpkin-apricot-pilaf",
      name: "Плов с тыквой, курагой и зирой",
      category: "mains",
      photoId: "plov-s-tykvoy-i-ovoshchami",
      price: 125,
      weight: "200",
      unit: "г",
      ingredients: "рис, тыква, морковь, курага без консервантов, репчатый лук, растительное масло, зира, соль",
      allergens: [],
      nutrition: { protein: 4.3, fat: 5.7, carbs: 43.2 }
    },
    {
      id: "lemon-curd-blini",
      name: "Блинчики с творогом и лимонной цедрой",
      category: "breakfast",
      photoId: "bliny-s-tvorogom",
      price: 98,
      weight: "120",
      unit: "г",
      ingredients: "творог, молоко, пшеничная мука, яйцо, сахар, лимонная цедра, растительное масло, сахарная пудра, соль",
      allergens: ["Молоко", "Глютен", "Яйца"],
      nutrition: { protein: 9.3, fat: 7.1, carbs: 23.6 }
    }
  ];

  // lib/menu-calendar.ts
  var published = new Map(menu_default.days.map((day) => [day.date, day]));
  var templates = menu_default.days.filter((day) => day.date >= "2026-11-23" && day.date <= "2026-11-28");
  var breakfasts = templates[0].items.filter((dish) => dish.category === "breakfast");
  var weekdays = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
  var weekStart = Date.UTC(2026, 10, 30);
  var dayMs = 864e5;
  var shabolovkaDays = /* @__PURE__ */ new Map();
  for (const week of [-1, 0, 1]) {
    for (const source of shabolovka_menu_default.days) {
      const date = new Date(Date.parse(source.date) + week * 7 * dayMs).toISOString().slice(0, 10);
      shabolovkaDays.set(date, { ...source, date, sourceDate: source.date });
    }
  }
  function menuDatesForCampus(campusId) {
    return campusId === "shabolovka26-28" ? [...shabolovkaDays.keys()] : [];
  }
  function catalogForDay(day) {
    const dishes = new Map(day.items.map((dish) => [dish.id, dish]));
    const catalog = day.sourceDate ? shabolovka_menu_default.days.flatMap((entry) => entry.items) : [...menu_default.days.flatMap((entry) => entry.items), ...daily_specials_default];
    for (const dish of catalog) {
      if (!dishes.has(dish.id)) dishes.set(dish.id, dish);
    }
    return dishes;
  }
  function rotate(items, index) {
    return items[(index % items.length + items.length) % items.length];
  }
  function dayForDate(date, campusId) {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    const existing = campusId === "shabolovka26-28" && shabolovkaDays.get(date) || published.get(date);
    if (existing) return existing;
    const midnight = /* @__PURE__ */ new Date(date + "T00:00:00Z");
    const weekday = midnight.getUTCDay();
    if (!weekday || midnight.toISOString().slice(0, 10) !== date) return;
    const week = Math.floor((midnight.getTime() - weekStart) / (7 * dayMs));
    const serviceDay = week * weekdays.length + weekday - 1;
    const special = rotate(daily_specials_default, weekday - 1 + week);
    const morning = Array.from({ length: 4 }, (_, i) => rotate(breakfasts, serviceDay * 4 + i));
    const items = [special, ...morning.filter((dish) => dish.id !== special.photoId)];
    const sets = templates[0].sets.map((set) => ({ ...set, groups: [] }));
    for (const [index, group] of templates[0].sets[0].groups.entries()) {
      const source = rotate(templates, weekday - 1 + index + week * (index + 1));
      items.push(...source.items.filter((dish) => dish.category === group.category && dish.id !== special.photoId));
      for (const set of sets) {
        const sourceSet = source.sets.find((s) => s.id === set.id);
        const sourceGroup = sourceSet.groups.find((g) => g.category === group.category);
        const options = sourceGroup.options.map((id) => id === special.photoId ? special.id : id);
        if (set.id === "mix" && group.category === special.category && !options.includes(special.id))
          options.unshift(special.id);
        set.groups.push({ ...sourceGroup, options });
      }
    }
    return { date, weekday: weekdays[weekday - 1], items, sets, specialId: special.id };
  }
  function dateForMenu(now = /* @__PURE__ */ new Date()) {
    const date = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Moscow",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(now);
    const midnight = /* @__PURE__ */ new Date(date + "T00:00:00Z");
    if (midnight.getUTCDay() === 0) midnight.setUTCDate(midnight.getUTCDate() + 1);
    return midnight.toISOString().slice(0, 10);
  }

  // lib/menu.ts
  var pickupLetters = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
  function choosePickupCode(orders) {
    const taken = new Set(orders.map((order) => order.pickupCode));
    const count = pickupLetters.length * 90;
    const start = crypto.getRandomValues(new Uint32Array(1))[0] % count;
    for (let offset = 0; offset < count; offset++) {
      const index = (start + offset) % count;
      const code = pickupLetters[Math.floor(index / 90)] + "-" + (10 + index % 90);
      if (!taken.has(code)) return code;
    }
    return null;
  }
  function clockTime(minute) {
    return String(Math.floor(minute / 60)).padStart(2, "0") + ":" + String(minute % 60).padStart(2, "0");
  }
  var slotMinutes = 15;
  var maxOrdersPerSlot = 2;
  var slotLimitMessage = `У вас уже есть ${maxOrdersPerSlot} заказа на это время. Выберите другой интервал.`;
  function slotStart(slot) {
    return slot.split("–", 1)[0];
  }
  var slots = Array.from({ length: 19 }, (_, i) => {
    const start = 11 * 60 + 30 + i * slotMinutes;
    return `${clockTime(start)}–${clockTime(start + slotMinutes)}`;
  });
  var featured = [
    "borscht",
    "turkey-julienne",
    "achuchuk",
    "moscow-cutlet",
    "chicken-noodles",
    "lentil-soup",
    "dill-potatoes",
    "apricot-compote",
    "pasta",
    "green-lobio",
    "vegetable-saute",
    "wheat-bread"
  ];
  var labels = {
    breakfast: "Завтраки",
    salads: "Салаты",
    soups: "Супы",
    mains: "Горячее",
    sides: "Гарниры",
    drinks: "Напитки",
    bread: "Хлеб"
  };
  var statusNames = {
    received: "Принят",
    preparing: "Готовится",
    ready: "Готов к выдаче",
    collected: "Выдано"
  };
  function lineKey(line) {
    return [line.id, ...line.choices].join("|");
  }
  function describeLine(day, line) {
    if (!line || typeof line.id !== "string" || !Array.isArray(line.choices) || !Number.isInteger(line.qty) || line.qty < 1 || line.qty > 30)
      return null;
    const set = day.sets.find((s) => s.id === line.id);
    if (set) {
      if (line.choices.length !== set.groups.length || !set.groups.every((g, i) => g.options.includes(line.choices[i])))
        return null;
      const details = line.choices.map((id) => day.items.find((x) => x.id === id)?.name).join(" · ");
      return { ...line, name: set.name, price: set.price, details };
    }
    const dish = day.items.find((x) => x.id === line.id);
    if (!dish || dish.price === null || line.choices.length) return null;
    return {
      ...line,
      name: dish.name,
      price: dish.price,
      details: dish.weight + " " + dish.unit
    };
  }
  function dateText(date, weekday = false) {
    return new Intl.DateTimeFormat("ru-RU", {
      timeZone: "UTC",
      day: "numeric",
      month: "long",
      ...weekday ? { weekday: "short" } : {}
    }).format(/* @__PURE__ */ new Date(date + "T12:00:00Z"));
  }
  function formatNutrient(n) {
    return n.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
  }

  // catalogue.js
  var photos = { "blinchik-s-myasom": "menu-1000/blinchik-s-myasom", "bliny-s-vishney": "menu-1000/bliny-s-vishney", "bliny-s-tvorogom": "menu-1000/bliny-s-tvorogom", "zapekanka-tvorozhnaya-s-kuragoy": "menu-1000/zapekanka-tvorozhnaya-s-kuragoy", "kasha-ovsyanaya-na-vode-s-yagodami": "menu-1000/kasha-ovsyanaya-na-vode-s-yagodami", "kasha-risovaya-molochnaya": "menu-1000/kasha-risovaya-molochnaya", "kesadilya-s-vetchinoy-syrom-pomidorami": "menu-1000/kesadilya-s-vetchinoy-syrom-pomidorami", "konvertik-iz-lavasha-s-syrom-i-zelenyu": "menu-1000/konvertik-iz-lavasha-s-syrom-i-zelenyu", "omlet-naturalnyy": "menu-1000/omlet-naturalnyy", "pitstsa-domashnyaya": "menu-1000/pitstsa-domashnyaya", "pitstsa-pepperoni": "menu-1000/pitstsa-pepperoni", "sosiska-v-lavashe": "menu-1000/sosiska-v-lavashe", "sosiska-zharenaya": "menu-1000/sosiska-zharenaya", "stripsy-kurinye": "menu-1000/stripsy-kurinye", "syrnik-tvorozhnyy-s-sakharnoy-pudroy": "menu-1000/syrnik-tvorozhnyy-s-sakharnoy-pudroy", "tost-krok-madam": "menu-1000/tost-krok-madam", "tost-s-vetchinoy-i-syrom": "menu-1000/tost-s-vetchinoy-i-syrom", "khot-dog-datskiy": "menu-1000/khot-dog-datskiy", "yaichnitsa-glazunya": "menu-1000/yaichnitsa-glazunya", "yaytso-otvarnoe": "menu-1000/yaytso-otvarnoe", "kefir-razlivnoy": "menu-1000/kefir-razlivnoy", "salat-grecheskiy-s-syrom-brynza": "menu-1000/salat-grecheskiy-s-syrom-brynza", "ruletiki-iz-vetchiny-s-syrom": "menu-1000/ruletiki-iz-vetchiny-s-syrom", "salat-vitaminnyy": "menu-1000/salat-vitaminnyy", "salat-duet-s-krabovymi-palochkami": "menu-1000/salat-duet-s-krabovymi-palochkami", "salat-iz-daykona-s-ogurtsom": "menu-1000/salat-iz-daykona-s-ogurtsom", "salat-osenniy-motiv": "menu-1000/salat-osenniy-motiv", "sup-delikatesnyy-s-kuritsey": "menu-1000/sup-delikatesnyy-s-kuritsey", "sup-pyure-ovoshchnoy": "menu-1000/sup-pyure-ovoshchnoy", "shchi-boyarskie-s-gribami": "menu-1000/shchi-boyarskie-s-gribami", "kotleta-kurinaya-gnezdyshko": "menu-1000/kotleta-kurinaya-gnezdyshko", "mintay-zharenyy-v-sukharyakh-panko": "menu-1000/mintay-zharenyy-v-sukharyakh-panko", "plov-s-tykvoy-i-ovoshchami": "menu-1000/plov-s-tykvoy-i-ovoshchami", "podzharka-iz-svininy": "menu-1000/podzharka-iz-svininy", "svinina-po-frantsuzski": "menu-1000/svinina-po-frantsuzski", "file-indeyki-otvarnoe": "menu-1000/file-indeyki-otvarnoe", "file-kurinoe-zapechennoe-s-ovoshchnym-zhyulenom": "menu-1000/file-kurinoe-zapechennoe-s-ovoshchnym-zhyulenom", "makarony-otvarnye-s-sousom-pesto": "menu-1000/makarony-otvarnye-s-sousom-pesto", "ovoshchi-na-paru-trio": "menu-1000/ovoshchi-na-paru-trio", "ris-otvarnoy": "menu-1000/ris-otvarnoy", "kompot-iz-sukhofruktov": "menu-1000/kompot-iz-sukhofruktov", "kompot-iz-yablok-s-karkade": "menu-1000/kompot-iz-yablok-s-karkade", "chay-v-assortimente": "menu-1000/chay-v-assortimente", "wheat-bread": "menu-1000/wheat-bread", "rye-bread": "menu-1000/rye-bread", "ruletiki-iz-lavasha-s-syrom": "menu-1000/ruletiki-iz-lavasha-s-syrom", "salat-iz-zapechennoy-svekly-s-ogurtsom": "menu-1000/salat-iz-zapechennoy-svekly-s-ogurtsom", "salat-iz-kinoa-s-pomidorami": "menu-1000/salat-iz-kinoa-s-pomidorami", "salat-tsezar-s-kuritsey": "menu-1000/salat-tsezar-s-kuritsey", "bulon-govyazhiy-s-zelenyu-i-grenkami": "menu-1000/bulon-govyazhiy-s-zelenyu-i-grenkami", "minestrone-s-fasolyu": "menu-1000/minestrone-s-fasolyu", "sup-kharcho-s-govyadinoy": "menu-1000/sup-kharcho-s-govyadinoy", "tefteli-myasnye-v-tomatnom-souse": "menu-1000/tefteli-myasnye-v-tomatnom-souse", "buzhenina-pripushchennaya-s-ovoshchami": "menu-1000/buzhenina-pripushchennaya-s-ovoshchami", "yazyk-otvarnoy": "menu-1000/yazyk-otvarnoy", "kuritsa-v-smetannom-souse-s-pesto": "menu-1000/kuritsa-v-smetannom-souse-s-pesto", "kotleta-kamchatskaya": "menu-1000/kotleta-kamchatskaya", "kartofelnye-draniki": "menu-1000/kartofelnye-draniki", "file-indeyki-zapechennoe-s-gribami": "menu-1000/file-indeyki-zapechennoe-s-gribami", "grechka-otvarnaya": "menu-1000/grechka-otvarnaya", "kartofelnoe-pyure": "menu-1000/kartofelnoe-pyure", "kapusta-brokkoli-na-paru": "menu-1000/kapusta-brokkoli-na-paru", "kompot-iz-klubniki": "menu-1000/kompot-iz-klubniki", "napitok-iz-tsitrusovykh": "menu-1000/napitok-iz-tsitrusovykh", "salat-iz-kvashenoy-kapusty-s-zelenym-lukom": "menu-1000/salat-iz-kvashenoy-kapusty-s-zelenym-lukom", "salat-krabovyy": "menu-1000/salat-krabovyy", "salat-berlinskiy-s-vetchinoy": "menu-1000/salat-berlinskiy-s-vetchinoy", "bulon-kurinyy-s-zelenyu-i-grenkami": "menu-1000/bulon-kurinyy-s-zelenyu-i-grenkami", "sup-gorokhovyy-s-kopchenostyami": "menu-1000/sup-gorokhovyy-s-kopchenostyami", "sup-pyure-iz-tykvy-i-tsvetnoy-kapusty-postnyy": "menu-1000/sup-pyure-iz-tykvy-i-tsvetnoy-kapusty-postnyy", "gorbusha-zapechennaya-s-ovoshchami-i-syrom": "menu-1000/gorbusha-zapechennaya-s-ovoshchami-i-syrom", "zharkoe-iz-kartofelya-s-gribami": "menu-1000/zharkoe-iz-kartofelya-s-gribami", "kotleta-poltavskaya": "menu-1000/kotleta-poltavskaya", "pechen-govyazhya-po-stroganovski": "menu-1000/pechen-govyazhya-po-stroganovski", "steyk-iz-svininy-na-grile": "menu-1000/steyk-iz-svininy-na-grile", "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom": "menu-1000/file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom", "file-kurinoe-otvarnoe-s-ovoshchami": "menu-1000/file-kurinoe-otvarnoe-s-ovoshchami", "mintay-pod-marinadom": "menu-1000/mintay-pod-marinadom", "kapusta-tushenaya": "menu-1000/kapusta-tushenaya", "zapechennyy-kartofel-bebi": "menu-1000/zapechennyy-kartofel-bebi", "ptitim-otvarnoy": "menu-1000/ptitim-otvarnoy", "kompot-iz-yablok": "menu-1000/kompot-iz-yablok", "napitok-iz-plodov-shipovnika": "menu-1000/napitok-iz-plodov-shipovnika", "salat-s-kuritsey-fasolyu-i-gribami": "menu-1000/salat-s-kuritsey-fasolyu-i-gribami", "salat-iz-daykona-s-morkovyu-i-zelenym-lukom": "menu-1000/salat-iz-daykona-s-morkovyu-i-zelenym-lukom", "salat-seld-pod-shuboy": "menu-1000/salat-seld-pod-shuboy", "salat-vitaminnyy-miks": "menu-1000/salat-vitaminnyy-miks", "ukha-norvezhskaya-s-gorbushey": "menu-1000/ukha-norvezhskaya-s-gorbushey", "shchi-zelenye-so-shpinatom-i-kuritsey": "menu-1000/shchi-zelenye-so-shpinatom-i-kuritsey", "lapsha-soba-s-ovoshchami": "menu-1000/lapsha-soba-s-ovoshchami", "kotleta-po-milanski": "menu-1000/kotleta-po-milanski", "mintay-zapechennyy-s-brokkoli-i-syrom": "menu-1000/mintay-zapechennyy-s-brokkoli-i-syrom", "svinina-po-kitayski": "menu-1000/svinina-po-kitayski", "file-kurinoe-v-klyare": "menu-1000/file-kurinoe-v-klyare", "kabachki-zharenye-s-pertsem-i-pomidorami": "menu-1000/kabachki-zharenye-s-pertsem-i-pomidorami", "ris-s-karri": "menu-1000/ris-s-karri", "spagetti-otvarnye": "menu-1000/spagetti-otvarnye", "kompot-iz-vishni": "menu-1000/kompot-iz-vishni", "achuchuk": "menu-1000/achuchuk", "salat-berlinskiy": "menu-1000/salat-berlinskiy", "salat-nesvizhskiy": "menu-1000/salat-nesvizhskiy", "salat-pokrovskiy": "menu-1000/salat-pokrovskiy", "borscht": "menu-1000/borscht", "chicken-noodles": "menu-1000/chicken-noodles", "lentil-soup": "menu-1000/lentil-soup", "bedro-kurinoe-otvarnoe": "menu-1000/bedro-kurinoe-otvarnoe", "moscow-cutlet": "menu-1000/moscow-cutlet", "kotleta-rybnaya-nezhenka-gorbusha-mintay": "menu-1000/kotleta-rybnaya-nezhenka-gorbusha-mintay", "kurinye-serdechki-v-slivochnom-souse": "menu-1000/kurinye-serdechki-v-slivochnom-souse", "green-lobio": "menu-1000/green-lobio", "turkey-julienne": "menu-1000/turkey-julienne", "dill-potatoes": "menu-1000/dill-potatoes", "pasta": "menu-1000/pasta", "vegetable-saute": "menu-1000/vegetable-saute", "apricot-compote": "menu-1000/apricot-compote", "kompot-iz-yagodnoy-smesi": "menu-1000/kompot-iz-yagodnoy-smesi", "salat-iz-svekly-s-chernoslivom": "menu-1000/salat-iz-svekly-s-chernoslivom", "salat-kubanskiy-ovoshchnoy": "menu-1000/salat-kubanskiy-ovoshchnoy", "rassolnik-s-kuritsey": "menu-1000/rassolnik-s-kuritsey", "shchi-iz-svezhey-kapusty": "menu-1000/shchi-iz-svezhey-kapusty", "bitochek-kurinyy-na-paru": "menu-1000/bitochek-kurinyy-na-paru", "kotleta-myasnaya-osobaya": "menu-1000/kotleta-myasnaya-osobaya", "kuritsa-v-slivochnom-souse": "menu-1000/kuritsa-v-slivochnom-souse", "ovoshchnoe-ragu-s-kabachkami": "menu-1000/ovoshchnoe-ragu-s-kabachkami", "file-kurinoe-brizol": "menu-1000/file-kurinoe-brizol", "grechka-s-gribami": "menu-1000/grechka-s-gribami", "fasol-struchkovaya-s-kunzhutom": "menu-1000/fasol-struchkovaya-s-kunzhutom", "kartofel-po-derevenski-dolkami": "menu-1000/kartofel-po-derevenski-dolkami", "kompot-iz-grush": "menu-1000/kompot-iz-grush", "napitok-iz-karkade": "menu-1000/napitok-iz-karkade", "cream-soup-yellow-lentils": "menu-1000/cream-soup-yellow-lentils", "chicken-mustard-cream": "menu-1000/chicken-mustard-cream", "buckwheat-mushrooms-thyme": "menu-1000/buckwheat-mushrooms-thyme", "beet-salad-horseradish": "menu-1000/beet-salad-horseradish", "pumpkin-apricot-pilaf": "menu-1000/pumpkin-apricot-pilaf", "lemon-curd-blini": "menu-1000/lemon-curd-blini", "shab-sendvich-s-kuritsey": "menu-1000/shab-sendvich-s-kuritsey", "shab-sendvich-s-vetchinoy-i-syrom": "menu-1000/shab-sendvich-s-vetchinoy-i-syrom", "shab-fruktovyy-stakanchik": "menu-1000/shab-fruktovyy-stakanchik", "shab-sup-molochnyy-vermishelevyy": "menu-1000/shab-sup-molochnyy-vermishelevyy", "shab-tost-s-vetchinoy-i-yaytsom": "menu-1000/shab-tost-s-vetchinoy-i-yaytsom", "shab-sosiska-kurinaya-gril": "menu-1000/shab-sosiska-kurinaya-gril", "shab-syrnik-tvorozhnyy": "menu-1000/shab-syrnik-tvorozhnyy", "shab-naggetsy-kurinye": "menu-1000/shab-naggetsy-kurinye", "shab-tvorog-s-yagodami": "menu-1000/shab-tvorog-s-yagodami", "shab-shaurma-s-kuritsey": "menu-1000/shab-shaurma-s-kuritsey", "shab-desert-tvorozhnyy-s-myusli-i-yagodami": "menu-1000/shab-desert-tvorozhnyy-s-myusli-i-yagodami", "shab-kasha-druzhba-molochnaya": "menu-1000/shab-kasha-druzhba-molochnaya", "shab-breakfast-salat-tsezar-s-kuritsey": "menu-1000/salat-tsezar-s-kuritsey", "shab-breakfast-salat-grecheskiy-s-syrom-brynza": "menu-1000/salat-grecheskiy-s-syrom-brynza", "shab-kesadilya-s-vetchinoy-i-syrom": "menu-1000/kesadilya-s-vetchinoy-syrom-pomidorami", "shab-kurinoe-file-brizol": "menu-1000/file-kurinoe-brizol", "shab-chay-chernyy-chay-zelenyy-pak-0-02-g": "menu-1000/chay-v-assortimente", "shab-wheat-bread-two": "menu-1000/wheat-bread", "shab-rye-bread-two": "menu-1000/rye-bread", "shab-blinchik-s-vishney": "menu-1000/bliny-s-vishney", "shab-kartofel-bebi-zapechennyy": "menu-1000/zapechennyy-kartofel-bebi", "shab-kompot-iz-vishni-s-m": "menu-1000/kompot-iz-vishni", "shab-lapsha-soba-s-ovoshchami-200g": "menu-1000/lapsha-soba-s-ovoshchami", "shab-kotleta-osobaya-myasnaya": "menu-1000/kotleta-myasnaya-osobaya", "shab-kartofel-po-derevenski-dolki": "menu-1000/kartofel-po-derevenski-dolkami" };
  var heroPhotos = ["beet-salad-horseradish", "bliny-s-vishney", "breakfast", "buckwheat-mushrooms-thyme", "chicken-mustard-cream", "cream-soup-yellow-lentils", "fix", "gorbusha-zapechennaya-s-ovoshchami-i-syrom", "green-lobio", "lemon-curd-blini", "mix", "ovoshchnoe-ragu-s-kabachkami", "pitstsa-domashnyaya", "pumpkin-apricot-pilaf", "svinina-po-kitayski", "tefteli-myasnye-v-tomatnom-souse"];
  var mobileHeroPhotos = ["breakfast", "fix", "mix", "ovoshchnoe-ragu-s-kabachkami", "pitstsa-domashnyaya"];
  return __toCommonJS(catalogue_exports);
})();
