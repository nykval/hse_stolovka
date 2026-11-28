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
    dateForMenu: () => dateForMenu,
    dateText: () => dateText,
    defaultCampus: () => defaultCampus,
    describeLine: () => describeLine,
    featured: () => featured,
    findCampus: () => findCampus,
    formatNutrient: () => formatNutrient,
    labels: () => labels,
    lineKey: () => lineKey,
    menu: () => menu_default,
    photos: () => photos,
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
  var campuses = [
    {
      id: "myasn20",
      title: "Мясницкая, 20",
      address: "ул. Мясницкая, 20",
      directions: "Спуститесь из холла на подвальный этаж. Столовая справа.",
      source: "https://www.hse.ru/buildinghse/dining/myasn20"
    },
    {
      id: "pokrov11",
      title: "Покровский бульвар, 11",
      address: "Покровский бульвар, 11, корпус N",
      directions: "Северный атриум, первый этаж корпуса N.",
      source: "https://www.hse.ru/buildinghse/dining/pokrov11"
    },
    {
      id: "myasn11",
      title: "Мясницкая, 11",
      address: "ул. Мясницкая, 11",
      directions: "От главного входа поверните налево и поднимитесь на второй этаж.",
      source: "https://www.hse.ru/buildinghse/dining/myasn11"
    },
    {
      id: "stbasm",
      title: "Старая Басманная, 21/4",
      address: "ул. Старая Басманная, 21/4, стр. 6",
      directions: "Строение 6, корпус Л, второй этаж. Из корпуса А ведёт переход.",
      source: "https://www.hse.ru/buildinghse/dining/stbasm"
    },
    {
      id: "tallin",
      title: "Таллинская, 34",
      address: "ул. Таллинская, 34",
      directions: "У главного входа поверните налево. Спуститесь на цокольный этаж и пройдите прямо.",
      source: "https://www.hse.ru/buildinghse/dining/tallin"
    },
    {
      id: "shabolovka26-28",
      title: "Шаболовская 26-28",
      address: "ул. Шаболовка, 26-28",
      directions: "Кафетерий — д. 26, стр. 4. Столовая — д. 28/11, стр. 2.",
      source: "https://www.hse.ru/buildinghse/dining"
    }
  ];
  var defaultCampus = campuses[0];
  function findCampus(id) {
    return campuses.find((campus) => campus.id === id);
  }

  // lib/menu.ts
  var slots = Array.from({ length: 19 }, (_, i) => {
    const minute = 11 * 60 + 30 + i * 15;
    return String(Math.floor(minute / 60)).padStart(2, "0") + ":" + String(minute % 60).padStart(2, "0");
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
    collected: "Выдан"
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
  function dateForMenu(menu) {
    const moscow = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "Europe/Moscow",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(/* @__PURE__ */ new Date());
    return menu.days.find((d) => d.date === moscow)?.date ?? menu.days.find((d) => d.date === "2026-11-27")?.date ?? menu.days[0].date;
  }
  function formatNutrient(n) {
    return n.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
  }

  // catalogue.js
  var photos = { "blinchik-s-myasom": "hse/blinchik-s-myasom", "bliny-s-vishney": "hse/bliny-s-vishney", "bliny-s-tvorogom": "hse/bliny-s-tvorogom", "zapekanka-tvorozhnaya-s-kuragoy": "hse/zapekanka-tvorozhnaya-s-kuragoy", "kasha-ovsyanaya-na-vode-s-yagodami": "hse/kasha-ovsyanaya-na-vode-s-yagodami", "kasha-risovaya-molochnaya": "hse/kasha-risovaya-molochnaya", "kesadilya-s-vetchinoy-syrom-pomidorami": "hse/kesadilya-s-vetchinoy-syrom-pomidorami", "konvertik-iz-lavasha-s-syrom-i-zelenyu": "hse/konvertik-iz-lavasha-s-syrom-i-zelenyu", "omlet-naturalnyy": "hse/omlet-naturalnyy", "pitstsa-domashnyaya": "hse/pitstsa-domashnyaya", "pitstsa-pepperoni": "hse/pitstsa-pepperoni", "sosiska-v-lavashe": "hse/sosiska-v-lavashe", "sosiska-zharenaya": "hse/sosiska-zharenaya", "stripsy-kurinye": "hse/stripsy-kurinye", "syrnik-tvorozhnyy-s-sakharnoy-pudroy": "hse/syrnik-tvorozhnyy-s-sakharnoy-pudroy", "tost-krok-madam": "hse/tost-krok-madam", "tost-s-vetchinoy-i-syrom": "hse/tost-s-vetchinoy-i-syrom", "khot-dog-datskiy": "hse/khot-dog-datskiy", "yaichnitsa-glazunya": "hse/yaichnitsa-glazunya", "yaytso-otvarnoe": "hse/yaytso-otvarnoe", "kefir-razlivnoy": "hse/kefir-razlivnoy", "salat-grecheskiy-s-syrom-brynza": "hse/salat-grecheskiy-s-syrom-brynza", "ruletiki-iz-vetchiny-s-syrom": "hse/ruletiki-iz-vetchiny-s-syrom", "salat-vitaminnyy": "hse/salat-vitaminnyy", "salat-duet-s-krabovymi-palochkami": "hse/salat-duet-s-krabovymi-palochkami", "salat-iz-daykona-s-ogurtsom": "hse/salat-iz-daykona-s-ogurtsom", "salat-osenniy-motiv": "hse/salat-osenniy-motiv", "sup-delikatesnyy-s-kuritsey": "hse/sup-delikatesnyy-s-kuritsey", "sup-pyure-ovoshchnoy": "hse/sup-pyure-ovoshchnoy", "shchi-boyarskie-s-gribami": "hse/shchi-boyarskie-s-gribami", "kotleta-kurinaya-gnezdyshko": "hse/kotleta-kurinaya-gnezdyshko", "mintay-zharenyy-v-sukharyakh-panko": "hse/mintay-zharenyy-v-sukharyakh-panko", "plov-s-tykvoy-i-ovoshchami": "hse/plov-s-tykvoy-i-ovoshchami", "podzharka-iz-svininy": "hse/podzharka-iz-svininy", "svinina-po-frantsuzski": "hse/svinina-po-frantsuzski", "file-indeyki-otvarnoe": "hse/file-indeyki-otvarnoe", "file-kurinoe-zapechennoe-s-ovoshchnym-zhyulenom": "hse/file-kurinoe-zapechennoe-s-ovoshchnym-zhyulenom", "makarony-otvarnye-s-sousom-pesto": "hse/makarony-otvarnye-s-sousom-pesto", "ovoshchi-na-paru-trio": "hse/ovoshchi-na-paru-trio", "ris-otvarnoy": "hse/ris-otvarnoy", "kompot-iz-sukhofruktov": "hse/kompot-iz-sukhofruktov", "kompot-iz-yablok-s-karkade": "hse/kompot-iz-yablok-s-karkade", "chay-v-assortimente": "hse/chay-v-assortimente", "wheat-bread": "hse/wheat-bread", "rye-bread": "hse/rye-bread", "ruletiki-iz-lavasha-s-syrom": "hse/ruletiki-iz-lavasha-s-syrom", "salat-iz-zapechennoy-svekly-s-ogurtsom": "hse/salat-iz-zapechennoy-svekly-s-ogurtsom", "salat-iz-kinoa-s-pomidorami": "hse/salat-iz-kinoa-s-pomidorami", "salat-tsezar-s-kuritsey": "hse/salat-tsezar-s-kuritsey", "bulon-govyazhiy-s-zelenyu-i-grenkami": "hse/bulon-govyazhiy-s-zelenyu-i-grenkami", "minestrone-s-fasolyu": "hse/minestrone-s-fasolyu", "sup-kharcho-s-govyadinoy": "hse/sup-kharcho-s-govyadinoy", "tefteli-myasnye-v-tomatnom-souse": "hse/tefteli-myasnye-v-tomatnom-souse", "buzhenina-pripushchennaya-s-ovoshchami": "hse/buzhenina-pripushchennaya-s-ovoshchami", "yazyk-otvarnoy": "hse/yazyk-otvarnoy", "kuritsa-v-smetannom-souse-s-pesto": "hse/kuritsa-v-smetannom-souse-s-pesto", "kotleta-kamchatskaya": "hse/kotleta-kamchatskaya", "kartofelnye-draniki": "hse/kartofelnye-draniki", "file-indeyki-zapechennoe-s-gribami": "hse/file-indeyki-zapechennoe-s-gribami", "grechka-otvarnaya": "hse/grechka-otvarnaya", "kartofelnoe-pyure": "hse/kartofelnoe-pyure", "kapusta-brokkoli-na-paru": "hse/kapusta-brokkoli-na-paru", "kompot-iz-klubniki": "hse/kompot-iz-klubniki", "napitok-iz-tsitrusovykh": "hse/napitok-iz-tsitrusovykh", "salat-iz-kvashenoy-kapusty-s-zelenym-lukom": "hse/salat-iz-kvashenoy-kapusty-s-zelenym-lukom", "salat-krabovyy": "hse/salat-krabovyy", "salat-berlinskiy-s-vetchinoy": "hse/salat-berlinskiy-s-vetchinoy", "bulon-kurinyy-s-zelenyu-i-grenkami": "hse/bulon-kurinyy-s-zelenyu-i-grenkami", "sup-gorokhovyy-s-kopchenostyami": "hse/sup-gorokhovyy-s-kopchenostyami", "sup-pyure-iz-tykvy-i-tsvetnoy-kapusty-postnyy": "hse/sup-pyure-iz-tykvy-i-tsvetnoy-kapusty-postnyy", "gorbusha-zapechennaya-s-ovoshchami-i-syrom": "hse/gorbusha-zapechennaya-s-ovoshchami-i-syrom", "zharkoe-iz-kartofelya-s-gribami": "hse/zharkoe-iz-kartofelya-s-gribami", "kotleta-poltavskaya": "hse/kotleta-poltavskaya", "pechen-govyazhya-po-stroganovski": "hse/pechen-govyazhya-po-stroganovski", "steyk-iz-svininy-na-grile": "hse/steyk-iz-svininy-na-grile", "file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom": "hse/file-kurinoe-zapechennoe-s-vetchinoy-pod-syrom", "file-kurinoe-otvarnoe-s-ovoshchami": "hse/file-kurinoe-otvarnoe-s-ovoshchami", "mintay-pod-marinadom": "hse/mintay-pod-marinadom", "kapusta-tushenaya": "hse/kapusta-tushenaya", "zapechennyy-kartofel-bebi": "hse/zapechennyy-kartofel-bebi", "ptitim-otvarnoy": "hse/ptitim-otvarnoy", "kompot-iz-yablok": "hse/kompot-iz-yablok", "napitok-iz-plodov-shipovnika": "hse/napitok-iz-plodov-shipovnika", "salat-s-kuritsey-fasolyu-i-gribami": "hse/salat-s-kuritsey-fasolyu-i-gribami", "salat-iz-daykona-s-morkovyu-i-zelenym-lukom": "hse/salat-iz-daykona-s-morkovyu-i-zelenym-lukom", "salat-seld-pod-shuboy": "hse/salat-seld-pod-shuboy", "salat-vitaminnyy-miks": "hse/salat-vitaminnyy-miks", "ukha-norvezhskaya-s-gorbushey": "hse/ukha-norvezhskaya-s-gorbushey", "shchi-zelenye-so-shpinatom-i-kuritsey": "hse/shchi-zelenye-so-shpinatom-i-kuritsey", "lapsha-soba-s-ovoshchami": "hse/lapsha-soba-s-ovoshchami", "kotleta-po-milanski": "hse/kotleta-po-milanski", "mintay-zapechennyy-s-brokkoli-i-syrom": "hse/mintay-zapechennyy-s-brokkoli-i-syrom", "svinina-po-kitayski": "hse/svinina-po-kitayski", "file-kurinoe-v-klyare": "hse/file-kurinoe-v-klyare", "kabachki-zharenye-s-pertsem-i-pomidorami": "hse/kabachki-zharenye-s-pertsem-i-pomidorami", "ris-s-karri": "hse/ris-s-karri", "spagetti-otvarnye": "hse/spagetti-otvarnye", "kompot-iz-vishni": "hse/kompot-iz-vishni", "achuchuk": "hse/achuchuk", "salat-berlinskiy": "hse/salat-berlinskiy", "salat-nesvizhskiy": "hse/salat-nesvizhskiy", "salat-pokrovskiy": "hse/salat-pokrovskiy", "borscht": "hse/borscht", "chicken-noodles": "hse/chicken-noodles", "lentil-soup": "hse/lentil-soup", "bedro-kurinoe-otvarnoe": "hse/bedro-kurinoe-otvarnoe", "moscow-cutlet": "hse/moscow-cutlet", "kotleta-rybnaya-nezhenka-gorbusha-mintay": "hse/kotleta-rybnaya-nezhenka-gorbusha-mintay", "kurinye-serdechki-v-slivochnom-souse": "hse/kurinye-serdechki-v-slivochnom-souse", "green-lobio": "hse/green-lobio", "turkey-julienne": "hse/turkey-julienne", "dill-potatoes": "hse/dill-potatoes", "pasta": "hse/pasta", "vegetable-saute": "hse/vegetable-saute", "apricot-compote": "hse/apricot-compote", "kompot-iz-yagodnoy-smesi": "hse/kompot-iz-yagodnoy-smesi", "salat-iz-svekly-s-chernoslivom": "hse/salat-iz-svekly-s-chernoslivom", "salat-kubanskiy-ovoshchnoy": "hse/salat-kubanskiy-ovoshchnoy", "rassolnik-s-kuritsey": "hse/rassolnik-s-kuritsey", "shchi-iz-svezhey-kapusty": "hse/shchi-iz-svezhey-kapusty", "bitochek-kurinyy-na-paru": "hse/bitochek-kurinyy-na-paru", "kotleta-myasnaya-osobaya": "hse/kotleta-myasnaya-osobaya", "kuritsa-v-slivochnom-souse": "hse/kuritsa-v-slivochnom-souse", "ovoshchnoe-ragu-s-kabachkami": "hse/ovoshchnoe-ragu-s-kabachkami", "file-kurinoe-brizol": "hse/file-kurinoe-brizol", "grechka-s-gribami": "hse/grechka-s-gribami", "fasol-struchkovaya-s-kunzhutom": "hse/fasol-struchkovaya-s-kunzhutom", "kartofel-po-derevenski-dolkami": "hse/kartofel-po-derevenski-dolkami", "kompot-iz-grush": "hse/kompot-iz-grush", "napitok-iz-karkade": "hse/napitok-iz-karkade" };
  return __toCommonJS(catalogue_exports);
})();
