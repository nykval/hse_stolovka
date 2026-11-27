"use strict";
(() => {
  const {
    menu,
    campuses,
    defaultCampus,
    findCampus,
    labels,
    photos,
    featured,
    slots,
    statusNames,
    dateText,
    dateForMenu,
    describeLine,
    lineKey,
    formatNutrient,
  } = PeremenaCatalog;
  const orders = PeremenaOrders;
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  const icon = (id, size = 18) =>
    `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><use href="#i-${id}"></use></svg>`;
  for (const element of document.querySelectorAll("[data-icon]"))
    element.outerHTML = icon(
      element.dataset.icon,
      Number(element.dataset.size || 18),
    );
  const assetRoot = new URL(
    "./assets/food/",
    document.querySelector('link[rel="icon"]').href,
  );
  const picture = (id) => new URL(photos[id] + ".webp", assetRoot).href;
  const dialog = $("dialog"),
    content = $("#sheet-content"),
    search = $("#search");
  const categoryNames = {
    ...labels,
    all: "Все блюда",
    sets: "Комплексы",
    favorites: "Избранное",
  };
  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem("peremena-" + key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function write(key, value) {
    try {
      localStorage.setItem("peremena-" + key, JSON.stringify(value));
    } catch {
      /* Session state still works. */
    }
  }
  const savedDate = read("day", dateForMenu(menu));
  let day = menu.days.find((d) => d.date === savedDate) || menu.days[0];
  let campus = findCampus(read("campus", defaultCampus.id)) || defaultCampus;
  const campusKey = (name, place = campus) =>
    place.id === defaultCampus.id ? name : name + "-" + place.id;
  const baskets = new Map(
    campuses.map((place) => {
      const saved = read(campusKey("carts", place), {});
      return [
        place.id,
        Object.fromEntries(
          menu.days.map((d) => [
            d.date,
            Array.isArray(saved?.[d.date])
              ? saved[d.date].filter((l) => describeLine(d, l))
              : [],
          ]),
        ),
      ];
    }),
  );
  let carts = baskets.get(campus.id);
  const orderCampus = (order) => findCampus(order.campusId) || defaultCampus;
  const favoriteIds = read("favorites", []);
  const favorites = new Set(Array.isArray(favoriteIds) ? favoriteIds : []);
  const now = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Moscow",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
  const defaultSlot = slots.find((s) => s > now) || "12:00";
  let savedSlots = read(campusKey("pickup-times"), {}) || {};
  let campusOrigin = "";
  const slotForDay = () =>
    slots.includes(savedSlots[day.date]) ? savedSlots[day.date] : defaultSlot;
  let slot = slotForDay(),
    category = "all",
    panel = "",
    selectedId = "",
    choices = [],
    receipt = null;
  let busy = false,
    pending = null,
    toastTimer,
    kitchenKey = "",
    refreshVersion = 0,
    kitchenRevision = 0;
  let serverReady;
  function prepareSession() {
    if (!serverReady)
      serverReady = orders.list().catch((error) => {
        serverReady = null;
        throw error;
      });
    return serverReady;
  }
  if (!orders.local) prepareSession().catch(() => {});
  const lines = () => carts[day.date];
  const details = () =>
    lines()
      .map((l) => describeLine(day, l))
      .filter(Boolean);
  const sum = (list) => list.reduce((total, l) => total + l.price * l.qty, 0);
  const dish = (id) => day.items.find((d) => d.id === id);
  const meal = (id) => day.sets.find((s) => s.id === id);
  const keyAttr = (key) => esc(key);
  const numberLabel = (n) => Number(n).toLocaleString("ru-RU");
  const normalize = (text) =>
    text.toLocaleLowerCase("ru").replaceAll("ё", "е").trim();
  function toast(text) {
    const el = $(".toast");
    el.textContent = text;
    el.classList.add("shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("shown"), 1900);
  }
  function stepper(key, title, qty) {
    const data = `data-key="${keyAttr(key)}"`;
    if (!qty)
      return `<button class="plus-button" data-action="plus" ${data} aria-label="Добавить: ${esc(title)}">${icon("plus", 21)}</button>`;
    return `<div class="stepper"><button data-action="minus" ${data} aria-label="Убрать одну порцию: ${esc(title)}">${icon("minus", 16)}</button><span aria-live="polite">${qty}</span><button data-action="plus" ${data} aria-label="Добавить ещё: ${esc(title)}" ${qty >= 30 ? "disabled" : ""}>${icon("plus", 16)}</button></div>`;
  }
  function change(line, delta) {
    if (busy) return;
    const id = lineKey(line),
      current = lines().find((l) => lineKey(l) === id);
    const qty = Math.max(0, Math.min(30, (current?.qty || 0) + delta));
    if (current) {
      current.qty = qty;
      if (!qty) carts[day.date] = lines().filter((l) => l !== current);
    } else if (qty && describeLine(day, { ...line, qty }))
      lines().push({ ...line, qty });
    write(campusKey("carts"), carts);
    renderMenu();
    if (panel === "cart") renderCart();
    if (panel === "dish") renderDish();
  }
  function card(d, index) {
    const id = esc(d.id),
      name = esc(d.name),
      favorite = favorites.has(d.id),
      qty = lines().find((l) => l.id === d.id)?.qty || 0;
    return `<article class="dish-card${photos[d.id] ? "" : " compact-card"}">
      ${photos[d.id] ? `<button class="photo-button" data-action="dish" data-id="${id}" aria-label="Подробнее: ${name}"><img loading="${index < 4 ? "eager" : "lazy"}" src="${esc(picture(d.id))}" alt="${name}"></button>` : ""}
      <button class="heart-button${favorite ? " saved" : ""}" data-action="favorite" data-id="${id}" aria-pressed="${favorite}" aria-label="${favorite ? "Убрать из избранного" : "В избранное"}: ${name}">${icon("heart", 18)}</button>
      <div class="dish-info"><button class="dish-name" data-action="dish" data-id="${id}"><span class="dish-meta">${esc(labels[d.category])}<i></i>${esc(d.weight)} ${esc(d.unit)}</span><span class="name-text">${name}</span></button>
      <div class="price-row"><b>${d.price} ₽</b>${stepper(d.id, d.name, qty)}</div></div></article>`;
  }
  function rank(d) {
    if (d.category === "bread" || d.id === "chay-v-assortimente") return 110;
    const i = featured.indexOf(d.id);
    return i >= 0 ? i : photos[d.id] ? 50 : 100;
  }
  const plurals = new Intl.PluralRules("ru");
  function dishCount(n) {
    const forms = { one: "блюдо", few: "блюда" };
    return n + " " + (forms[plurals.select(n)] || "блюд");
  }
  const shortWeekday = new Intl.DateTimeFormat("ru-RU", {
    weekday: "short",
    timeZone: "UTC",
  });
  const menuDate = (d) => new Date(d.date + "T12:00:00Z");
  $("#week-range").textContent = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).formatRange(menuDate(menu.days[0]), menuDate(menu.days.at(-1)));
  function updateNav() {
    const active =
      panel === "receipt" || panel === "history" || panel === "repeat"
        ? "history"
        : panel === "cart" || (panel === "set" && editingKey !== null)
          ? "cart"
          : category === "favorites"
            ? "favorites"
            : "menu";
    for (const el of document.querySelectorAll(
      ".mobile-nav button, .nav-link, .header-heart",
    )) {
      const current = el.dataset.action === active;
      el.classList.toggle("current", current);
      if (current) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    }
  }
  const dailyPicks = new Set([
    "bliny-s-vishney",
    "tefteli-myasnye-v-tomatnom-souse",
    "gorbusha-zapechennaya-s-ovoshchami-i-syrom",
    "svinina-po-kitayski",
    "green-lobio",
    "ovoshchnoe-ragu-s-kabachkami",
  ]);
  function renderMenu() {
    for (const label of document.querySelectorAll("[data-campus-title]"))
      label.textContent = campus.title;
    for (const button of document.querySelectorAll(".campus-trigger"))
      button.setAttribute(
        "aria-label",
        "Сменить корпус. Сейчас " + campus.title,
      );
    const notice = $("#campus-notice");
    notice.hidden = campus.id === defaultCampus.id;
    notice.querySelector("a").href = campus.source;
    $(".week-strip").innerHTML = menu.days
      .map((d) => {
        const count = carts[d.date].reduce((sum, l) => sum + l.qty, 0);
        return `<button data-action="date" data-id="${d.date}" aria-pressed="${d.date === day.date}" aria-label="${esc(d.weekday)}, ${dateText(d.date)}${count ? ", в корзине: " + count : ""}"><span>${shortWeekday.format(menuDate(d))}</span><b>${d.date.slice(-2)}</b>${count ? icon("bag", 12) : ""}</button>`;
      })
      .join("");
    $("#set-price").textContent = meal("fix").price + " ₽";
    const pick =
      day.items.find((d) => d.price !== null && dailyPicks.has(d.id)) ||
      day.items.find((d) => d.price !== null);
    const dailyPick = $("#daily-pick");
    dailyPick.hidden = !pick;
    if (pick) {
      dailyPick.dataset.id = pick.id;
      dailyPick.setAttribute("aria-label", "Подробнее: " + pick.name);
      if ($("#pick-photo").src !== picture(pick.id))
        $("#pick-photo").src = picture(pick.id);
      $("#pick-category").textContent = "Блюдо дня · " + dateText(day.date);
      $("#pick-name").textContent = pick.name;
      $("#pick-price").textContent = pick.price + " ₽";
      $("#pick-portion").textContent = pick.weight + " " + pick.unit;
    }
    updateNav();
    const cats = [
      "all",
      "sets",
      ...[
        "soups",
        "mains",
        "salads",
        "sides",
        "drinks",
        "breakfast",
        "bread",
      ].filter((c) =>
        day.items.some((d) => d.category === c && d.price !== null),
      ),
    ];
    if (category === "favorites") cats.unshift(category);
    $(".categories").innerHTML = cats
      .map(
        (c) =>
          `<button class="${category === c ? "selected" : ""}" aria-pressed="${category === c}" data-action="category" data-id="${c}">${esc(categoryNames[c])}</button>`,
      )
      .join("");
    const query = normalize(search.value);
    $('[data-action="clear"]').hidden = !search.value;
    $(".header-heart").classList.toggle("chosen", category === "favorites");
    const results = day.items
      .filter(
        (d) =>
          d.price !== null &&
          (category === "all" ||
            category === d.category ||
            (category === "favorites" && favorites.has(d.id))) &&
          normalize(d.name).includes(query),
      )
      .sort((a, b) => rank(a) - rank(b));
    const info = $("#result-info");
    info.hidden = !query;
    info.textContent = query
      ? "Поиск по меню · " + dishCount(results.length)
      : "";
    if (category === "sets")
      $("#results").innerHTML =
        `<div class="set-grid">${day.sets.map(setCard).join("")}</div>`;
    else if (category === "all" && !query) {
      const sections = [
        "mains",
        "soups",
        "salads",
        "sides",
        "breakfast",
        "drinks",
        "bread",
      ];
      $("#results").innerHTML = sections
        .map((key) => {
          const items = results.filter((d) => d.category === key);
          if (!items.length) return "";
          return `<section class="food-section"><h3>${esc(labels[key])}</h3><div class="cards">${items.map(card).join("")}</div></section>`;
        })
        .join("");
    } else if (results.length)
      $("#results").innerHTML =
        `<div class="cards">${results.map(card).join("")}</div>`;
    else
      $("#results").innerHTML =
        `<div class="empty"><span>${icon(category === "favorites" ? "heart" : "search", 24)}</span><h3>${category === "favorites" && !query ? "Пока нет избранных блюд на этот день" : "Блюда не найдены"}</h3><p>${category === "favorites" && !query ? "Нажмите сердечко на карточке блюда." : "Попробуйте другое название или категорию."}</p><button class="secondary" data-action="menu">Все блюда</button></div>`;
    const count = lines().reduce((n, l) => n + l.qty, 0);
    $("#cart-count").textContent = count;
    $(".cart-button").setAttribute("aria-label", "Корзина, позиций: " + count);
    $("#nav-qty").hidden = !count;
    $("#nav-qty").textContent = count;
    $(".mobile-nav [data-action=cart]").setAttribute(
      "aria-label",
      count
        ? "Корзина, позиций: " + count + ", " + sum(details()) + " ₽"
        : "Корзина",
    );
  }
  function show(name, title, html) {
    if (panel !== name) {
      dialog.scrollTop = 0;
      refreshVersion++;
    }
    panel = name;
    updateNav();
    dialog.classList.toggle("builder-sheet", name === "set");
    dialog.classList.toggle("campus-sheet", name === "location");
    dialog.setAttribute("aria-label", title);
    content.innerHTML = html;
    if (!dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
  }
  function close() {
    if (busy || !dialog.open) return;
    if (panel === "location" && campusOrigin === "cart") returnToCampusOrigin();
    else if (panel === "set" && editingKey !== null) cancelEdit();
    else dialog.close();
  }
  dialog.addEventListener("close", () => {
    panel = "";
    updateNav();
    refreshVersion++;
    document.body.style.overflow = "";
  });
  dialog.addEventListener("cancel", (e) => {
    if (busy) e.preventDefault();
    else if (panel === "location" && campusOrigin === "cart") {
      e.preventDefault();
      returnToCampusOrigin();
    } else if (panel === "set" && content.querySelector(".chooser-header")) {
      e.preventDefault();
      backToTray();
    } else if (panel === "set" && editingKey !== null) {
      e.preventDefault();
      cancelEdit();
    } else if (panel === "repeat") {
      e.preventDefault();
      renderReceipt(receipt);
    }
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      const b = dialog.getBoundingClientRect();
      if (
        e.clientX < b.left ||
        e.clientX > b.right ||
        e.clientY < b.top ||
        e.clientY > b.bottom
      )
        close();
    }
  });
  const pad = (html, simple = true) =>
    `<div class="sheet-pad${simple ? " simple" : ""}">${html}</div>`;
  const heading = (symbol, tag, title) =>
    `<p class="eyeline">${icon(symbol, 16)} ${esc(tag)}</p><h2>${esc(title)}</h2>`;
  const primary = (action, text) =>
    `<button class="primary full" data-action="${action}">${esc(text)}</button>`;
  function campusResults(value = "") {
    const query = normalize(value);
    const matches = campuses.filter((place) =>
      normalize(place.address + " " + place.title).includes(query),
    );
    $("#campus-results").innerHTML =
      matches
        .map((place) => {
          const chosen = place.id === campus.id;
          const basket = baskets.get(place.id)[day.date];
          const total = sum(basket.map((line) => describeLine(day, line)));
          return `<button class="campus-option" data-action="pick-campus" data-id="${place.id}" aria-pressed="${chosen}">
        <span class="campus-option-main"><strong>${esc(place.title)}</strong><span>${esc(place.directions)}</span>
        ${total ? `<small>${icon("bag", 12)} Корзина · ${total} ₽</small>` : ""}</span>
        <span class="campus-choice-mark" aria-hidden="true">${chosen ? icon("check", 14) : ""}</span></button>`;
        })
        .join("") ||
      '<div class="campus-empty"><strong>Корпус не найден</strong><p>Попробуйте название улицы или номер дома.</p><button class="secondary" data-action="reset-campus">Показать все корпуса</button></div>';
  }
  function openCampus(button) {
    campusOrigin =
      panel === "cart"
        ? "cart"
        : button.closest("footer")
          ? "footer"
          : "header";
    show(
      "location",
      "Выберите корпус",
      `<div class="campus-picker"><header class="campus-picker-head">
      <p>${icon("pin", 16)} Столовые ВШЭ · Москва</p><h2>Где заберёте обед?</h2></header>
      <div class="campus-picker-body"><label class="campus-search">${icon("search", 17)}<input id="campus-query" type="search" placeholder="Улица или номер дома" aria-label="Найти корпус"></label>
      <div class="campus-list" id="campus-results" aria-label="Корпуса"></div></div>
      <div class="campus-picker-foot">${lines().length ? "<p>У каждого корпуса своя корзина. Ваш выбор сохранится по прежнему адресу.</p>" : ""}
      <a href="https://www.hse.ru/buildinghse/dining/" target="_blank" rel="noopener noreferrer">Справочник столовых ВШЭ</a></div></div>`,
    );
    campusResults();
  }
  function returnToCampusOrigin() {
    if (campusOrigin === "cart") {
      renderCart();
      content.querySelector(".pickup-place")?.focus({ preventScroll: true });
    } else dialog.close();
  }
  function selectCampus(id) {
    const next = findCampus(id);
    if (!next) return;
    const changed = campus.id !== id;
    campus = next;
    write("campus", id);
    carts = baskets.get(id);
    savedSlots = read(campusKey("pickup-times"), {}) || {};
    slot = slotForDay();
    pending = null;
    renderMenu();
    returnToCampusOrigin();
    if (changed && campusOrigin !== "cart") {
      toast("Место получения · " + campus.title);
      if (campusOrigin === "footer") {
        $("#menu").focus({ preventScroll: true });
        $("#menu").scrollIntoView({ behavior: "smooth" });
      }
    }
  }
  function renderDish() {
    const d = dish(selectedId),
      qty = lines().find((l) => l.id === d.id)?.qty || 0;
    const macros = [
      ["Белки", d.nutrition.protein],
      ["Жиры", d.nutrition.fat],
      ["Углеводы", d.nutrition.carbs],
    ];
    show(
      "dish",
      d.name,
      (photos[d.id]
        ? `<img class="detail-photo" src="${esc(picture(d.id))}" alt="${esc(d.name)}">`
        : "") +
        pad(
          `
      ${heading(d.category, labels[d.category] + " · " + d.weight + " " + d.unit, d.name)}
      <h3>Состав</h3><p class="body-copy">${esc(d.ingredients)}.</p><h3>БЖУ на порцию</h3>
      <div class="nutrients">${macros.map(([k, v]) => `<div><span>${k}</span><b>${formatNutrient(v)} г</b></div>`).join("")}</div>
      <h3>Аллергены</h3><p class="body-copy">${d.allergens.length ? "По составу: " + esc(d.allergens.join(", ").toLowerCase()) + "." : "В меню нет отдельной маркировки."} При аллергии уточните состав у сотрудников столовой.</p>
      ${photos[d.id] ? '<p class="quiet">Фото иллюстрирует подачу.</p>' : ""}
      <div class="detail-buy"><b>${d.price} ₽</b>${qty ? stepper(d.id, d.name, qty) : `<button class="primary" data-action="plus" data-key="${esc(d.id)}">Добавить в корзину</button>`}</div>`,
          false,
        ),
    );
  }
  const portion = (d) => esc(d.weight) + " " + esc(d.unit);
  const shortSetName = (s) => s.name.replace(/^Комплекс\s*|[«»]/g, "");
  function setCard(s) {
    const previews = s.groups
      .slice(0, 3)
      .map((g) => `<img src="${esc(picture(g.options[0]))}" alt="">`)
      .join("");
    return `<button class="set-card" data-action="set" data-id="${esc(s.id)}">
      <span class="set-previews" aria-hidden="true">${previews}</span>
      <strong>${esc(s.name)}</strong><span>Салат, суп, горячее, гарнир, напиток и хлеб</span>
      <b>Собрать за ${s.price} ₽</b></button>`;
  }
  function nutrition(d) {
    return `<p>${esc(d.ingredients)}.</p><p>На порцию · Белки ${formatNutrient(d.nutrition.protein)} г · Жиры ${formatNutrient(d.nutrition.fat)} г · Углеводы ${formatNutrient(d.nutrition.carbs)} г</p>${d.allergens.length ? "<p>Аллергены по составу: " + esc(d.allergens.join(", ").toLowerCase()) + ".</p>" : ""}`;
  }
  let editingKey = null,
    drafts = {},
    groupIndex = null,
    trayScroll = 0,
    trayOffset = 0;
  function openSet(id, original) {
    if (panel !== "set") {
      drafts = {};
      editingKey = original ? lineKey(original) : null;
      if (original) drafts[id] = [...original.choices];
    }
    const set = meal(id);
    selectedId = id;
    choices = drafts[id] ||= set.groups.map((g) => g.options[0]);
    trayScroll = 0;
    trayOffset = 0;
    renderTray();
  }
  function trayCard(g, i) {
    const d = dish(choices[i]),
      editable = g.options.length > 1;
    return `<button class="tray-card" data-action="group" data-group="${i}" aria-label="${esc(g.name)}: ${esc(d.name)}. ${editable ? "Заменить" : "Состав"}">
      <span class="tray-photo"><img src="${esc(picture(d.id))}" alt=""><span class="tray-tag">${icon(g.category, 14)} ${esc(g.name)}</span></span>
      <span class="tray-copy"><strong>${esc(d.name)}</strong><span class="tray-meta"><span>${portion(d)}</span><span>${icon(editable ? "edit" : "info", 13)} ${editable ? "Заменить" : "Состав"}</span></span></span>
    </button>`;
  }
  function trayNutrition() {
    const nutrients = [
      ["protein", "Белки"],
      ["fat", "Жиры"],
      ["carbs", "Углеводы"],
    ];
    return nutrients
      .map(([key, label]) => {
        const grams = choices.reduce(
          (sum, id) => sum + dish(id).nutrition[key],
          0,
        );
        return `<div><strong>${formatNutrient(grams)} г</strong><span>${label}</span></div>`;
      })
      .join("");
  }
  function renderTray(focus) {
    groupIndex = null;
    const set = meal(selectedId);
    const original =
      editingKey === null
        ? null
        : lines().find((l) => lineKey(l) === editingKey);
    const qty = original?.qty || 1;
    const footer = original
      ? `<button class="tray-cancel" data-action="cancel-edit">Отмена</button><button class="primary" data-action="save-set">${icon("check", 16)} Сохранить · ${set.price * qty} ₽</button>`
      : `<span>${esc(set.name)}</span><button class="primary" data-action="add-set">${icon("bag", 17)} Добавить в корзину · ${set.price} ₽</button>`;
    const tabs = day.sets
      .map(
        (s) =>
          `<button data-action="set" data-id="${esc(s.id)}" aria-pressed="${s.id === set.id}">${esc(shortSetName(s))} <span>${s.price} ₽</span></button>`,
      )
      .join("");
    show(
      "set",
      original ? "Измените обед" : "Соберите обед",
      `<div class="builder-layout">
      <div class="builder-scroll">
        <header class="tray-hero"><div><p class="tray-address">${icon("calendar", 15)} ${esc(dateText(day.date, true))} · ${esc(campus.title)}</p><h2>${original ? "Измените обед" : "Соберите обед"}</h2><div class="tray-tabs" role="group" aria-label="Вид комплекса">${tabs}</div></div></header>
        <section class="tray-body"><div class="tray-nutrition" role="group" aria-label="БЖУ всего комплекса">${trayNutrition()}</div><div class="tray-title"><h3>На подносе</h3><button data-action="composition">${icon("info", 15)} Состав и БЖУ</button></div>
          <div class="tray-grid">${set.groups.map(trayCard).join("")}</div></section>
      </div><p id="tray-error" class="tray-error" role="alert" hidden></p><footer class="tray-footer">${footer}</footer></div>`,
    );
    $(".builder-scroll").scrollTop = trayScroll;
    $(".tray-grid").scrollLeft = trayOffset;
    if (focus) content.querySelector(focus)?.focus({ preventScroll: true });
  }
  function showTrayDetail(title, html, footer = "") {
    show(
      "set",
      title,
      `<div class="builder-layout"><header class="chooser-header"><button data-action="tray">${icon("back", 12)} К подносу</button><h2 tabindex="-1">${esc(title)}</h2></header><div class="builder-scroll chooser-body">${html}</div>${footer}</div>`,
    );
    $(".chooser-header h2").focus({ preventScroll: true });
  }
  function openGroup(i) {
    const group = meal(selectedId).groups[i];
    trayScroll = $(".builder-scroll").scrollTop;
    trayOffset = $(".tray-grid").scrollLeft;
    groupIndex = i;
    const editable = group.options.length > 1;
    const options = editable
      ? `<div class="option-rail" role="group" aria-label="Варианты замены">${group.options
          .map((id) => {
            const d = dish(id);
            return `<button class="choice-main" data-action="preview-option" data-id="${esc(id)}" aria-label="${esc(d.name)}, ${portion(d)}"><img src="${esc(picture(id))}" alt=""><span>${esc(d.name)}</span></button>`;
          })
          .join("")}</div>`
      : "";
    const footer = editable
      ? '<footer class="tray-footer preview-footer"><button class="primary" data-action="choose">Выбрать блюдо</button></footer>'
      : "";
    showTrayDetail(
      group.name,
      `<article class="option-preview" aria-live="polite"></article>${options}<details class="option-facts"${editable ? "" : " open"}><summary>Состав и БЖУ</summary><div></div></details>`,
      footer,
    );
    previewOption(choices[i]);
  }
  function previewOption(id) {
    if (!meal(selectedId).groups[groupIndex]?.options.includes(id)) return;
    const d = dish(id);
    $(".option-preview").innerHTML =
      `<img src="${esc(picture(id))}" alt=""><div><span>${portion(d)}</span><h3>${esc(d.name)}</h3></div>`;
    $(".option-facts > div").innerHTML = nutrition(d);
    for (const option of content.querySelectorAll(".option-rail button")) {
      option.setAttribute("aria-pressed", String(option.dataset.id === id));
      if (option.dataset.id === id) {
        const rail = option.parentElement;
        rail.scrollLeft +=
          option.getBoundingClientRect().left -
          rail.getBoundingClientRect().left -
          (rail.clientWidth - option.offsetWidth) / 2;
      }
    }
    const confirm = content.querySelector('[data-action="choose"]');
    if (confirm) confirm.dataset.id = id;
  }
  function showComposition() {
    trayOffset = $(".tray-grid").scrollLeft;
    trayScroll = $(".builder-scroll").scrollTop;
    groupIndex = null;
    const items = choices
      .map((id) => {
        const d = dish(id);
        return `<article class="composition-card"><img src="${esc(picture(id))}" alt=""><div><strong>${esc(d.name)} · ${portion(d)}</strong>${nutrition(d)}</div></article>`;
      })
      .join("");
    showTrayDetail(
      "Состав и БЖУ",
      items +
        '<p class="quiet">При аллергии уточните состав у сотрудников столовой.</p>',
    );
  }
  function backToTray() {
    const target =
      groupIndex === null
        ? '[data-action="composition"]'
        : `[data-action="group"][data-group="${groupIndex}"]`;
    renderTray(target);
  }
  function cancelEdit() {
    const originalKey = editingKey;
    editingKey = null;
    renderCart();
    content
      .querySelector(
        '[data-action="edit-set"][data-key="' + CSS.escape(originalKey) + '"]',
      )
      ?.focus();
  }
  function saveSet() {
    const original = lines().find((l) => lineKey(l) === editingKey);
    if (!original) return cancelEdit();
    const replacement = {
      id: selectedId,
      choices: [...choices],
      qty: original.qty,
    };
    if (!describeLine(day, replacement)) return;
    const existing = lines().find(
      (l) => l !== original && lineKey(l) === lineKey(replacement),
    );
    if (existing && existing.qty + original.qty > 30) {
      const error = $("#tray-error");
      error.textContent =
        "Такой комплекс уже в корзине. Можно заказать до 30 одинаковых порций.";
      error.hidden = false;
      return;
    }
    if (existing) {
      existing.qty += original.qty;
      carts[day.date] = lines().filter((l) => l !== original);
    } else Object.assign(original, replacement);
    editingKey = null;
    write(campusKey("carts"), carts);
    renderMenu();
    renderCart();
    content
      .querySelector(
        '[data-action="edit-set"][data-key="' +
          CSS.escape(lineKey(replacement)) +
          '"]',
      )
      ?.focus({ preventScroll: true });
  }
  function cartRow(l) {
    const set = meal(l.id),
      preview = set
        ? l.choices[set.groups.findIndex((g) => g.category === "mains")] ||
          l.choices[0]
        : l.id;
    const key = keyAttr(lineKey(l));
    return `<div class="cart-line"><img class="line-thumb" src="${esc(picture(preview))}" alt=""><div class="cart-text"><strong>${esc(l.name)}</strong>${set ? `<details class="cart-composition"><summary>Состав комплекса</summary><p>${esc(l.details)}</p></details><button class="edit-line" data-action="edit-set" data-key="${key}">${icon("edit", 13)} Изменить состав</button>` : `<small>${esc(l.details)}</small>`}<b>${l.price * l.qty} ₽</b></div>${stepper(lineKey(l), l.name, l.qty)}</div>`;
  }
  function renderCart() {
    const items = details(),
      total = sum(items);
    show(
      "cart",
      "Корзина",
      pad(
        heading("bag", "Предзаказ", "Корзина") +
          `<button class="pickup-place" data-action="location" aria-haspopup="dialog">${icon("pin", 18)}<span><small>Место получения</small><strong>${esc(campus.address)}</strong></span>${icon("down", 13)}</button>` +
          (items.length
            ? `
      <p class="date-caption">${esc(day.weekday)}, ${dateText(day.date)}</p>
      <div class="cart-lines">${items.map(cartRow).join("")}</div>
      <label class="pickup"><span>${icon("clock", 17)} Время получения</span><span class="select-wrap"><select id="slot" aria-label="Время получения">${slots.map((s) => `<option ${s === slot ? "selected" : ""}>${s}</option>`).join("")}</select>${icon("down", 16)}</span></label>
      <div class="total"><span>Итого</span><b>${total} ₽</b></div>
      <p class="demo-note">${orders.local ? "Учебный заказ сохранится в этом браузере." : "Заказ появится на учебной кухне."} ${campus.id !== defaultCampus.id ? "Меню и цены — из учебного меню Мясницкой, 20. " : ""}Время выдачи демонстрационное. Оплата не требуется.</p>
      <p class="error" role="alert" id="checkout-error" hidden></p>${primary("submit", "Оформить учебный заказ")}`
            : `
      <div class="empty"><span>${icon("bag", 24)}</span><h3>Что возьмём на обед?</h3><p>Добавьте блюда из меню на ${dateText(day.date)}.</p><button class="primary" data-action="menu">Выбрать блюда</button></div>`),
      ),
    );
  }
  const pickupHints = {
    received: "Кухня получила ваш учебный заказ.",
    preparing: "Обед готовится. Здесь появится отметка о готовности.",
    ready: "Покажите номер заказа на учебной выдаче.",
    collected: "Заказ выдан.",
  };
  function renderReceipt(order) {
    receipt = order;
    const place = orderCampus(order);
    const stages = Object.keys(pickupHints);
    const current = stages.indexOf(order.status);
    const progress = stages
      .map(
        (status, i) =>
          `<li class="${i < current ? "done" : i === current ? "now" : ""}"${i === current ? ' aria-current="step"' : ""}><i>${i < current ? icon("check", 12) : ""}</i><span>${esc(statusNames[status])}</span></li>`,
      )
      .join("");
    show(
      "receipt",
      "Ваш заказ",
      pad(`<article class="order-ticket"><p class="ticket-label">${icon("history", 15)} Учебный заказ</p><h2>Заказ № ${numberLabel(order.number)}</h2>
      <div class="ticket-pickup"><div><span>Получение</span><b>${esc(order.slot)}</b></div><div><span>${dateText(order.date, true)}</span><b>${esc(place.address)}</b></div></div><p class="ticket-directions">${icon("pin", 14)} ${esc(place.directions)}</p>
      </article><ol class="order-progress" aria-label="Статус заказа">${progress}</ol><p class="pickup-hint" role="status">${esc(pickupHints[order.status])}</p>
      <div class="summary-lines">${order.lines.map((l) => `<div><span>${esc(l.name)} × ${l.qty}</span><b>${l.qty * l.price} ₽</b></div>`).join("")}</div>
      <div class="total"><span>Итого</span><b>${order.total} ₽</b></div>
      <div class="receipt-actions"><button class="secondary" data-action="history">Мои заказы</button><button class="primary" data-action="repeat">Повторить заказ</button></div>`),
    );
  }
  function repeatOrder(confirm) {
    const additions = [],
      unavailable = [];
    for (const l of receipt.lines) {
      const valid = describeLine(day, l);
      const inCart =
        lines().find((item) => lineKey(item) === lineKey(l))?.qty || 0;
      if (!valid || inCart + l.qty > 30) {
        unavailable.push(
          esc(l.name) +
            (valid ? " — превышен лимит порций" : " — нет в меню на этот день"),
        );
      } else additions.push(valid);
    }
    if (confirm && additions.length) {
      for (const l of additions) {
        const existing = lines().find((item) => lineKey(item) === lineKey(l));
        if (existing) existing.qty += l.qty;
        else lines().push({ id: l.id, choices: [...l.choices], qty: l.qty });
      }
      write(campusKey("carts"), carts);
      renderMenu();
      renderCart();
      return;
    }
    const total = sum(additions);
    show(
      "repeat",
      "Повторить заказ",
      pad(
        heading("history", dateText(day.date, true), "Повторить заказ") +
          `<p class="body-copy">Из заказа № ${numberLabel(receipt.number)} в корзину на ${dateText(day.date)}. Корпус — ${esc(campus.address)}.</p>
      <div class="summary-lines">${additions.map((l) => `<div><span>${esc(l.name)} × ${l.qty}</span><b>${l.qty * l.price} ₽</b></div>`).join("")}</div>
      ${unavailable.length ? `<div class="repeat-unavailable"><h3>Пропустим при повторе</h3><ul>${unavailable.map((name) => `<li>${name}</li>`).join("")}</ul></div>` : ""}
      <div class="receipt-actions"><button class="secondary" data-action="back-receipt">К заказу</button>${additions.length ? `<button class="primary" data-action="apply-repeat">В корзину · ${total} ₽</button>` : '<button class="primary" data-action="menu">Открыть меню</button>'}</div>`,
      ),
    );
  }
  function newOrderKey() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(
      "",
    );
    return [
      hex.slice(0, 8),
      hex.slice(8, 12),
      hex.slice(12, 16),
      hex.slice(16, 20),
      hex.slice(20),
    ].join("-");
  }
  async function checkout() {
    if (busy || !lines().length) return;
    busy = true;
    const button = $('[data-action="submit"]'),
      error = $("#checkout-error");
    button.disabled = true;
    button.textContent = "Оформляем…";
    error.hidden = true;
    $("#slot").disabled = true;
    try {
      if (!orders.local) await prepareSession();
      const payload = {
          date: day.date,
          slot,
          lines: lines().map((l) => ({ ...l })),
        },
        signature = JSON.stringify(payload);
      pending =
        pending ||
        read(campusKey(orders.local ? "pending-local" : "pending"), null);
      if (pending?.signature !== signature)
        pending = { signature, key: newOrderKey() };
      write(campusKey(orders.local ? "pending-local" : "pending"), pending);
      const result = await orders.submit({
        ...payload,
        campusId: campus.id,
        requestId: pending.key,
      });
      carts[day.date] = [];
      write(campusKey("carts"), carts);
      pending = null;
      write(campusKey(orders.local ? "pending-local" : "pending"), null);
      renderMenu();
      renderReceipt(result);
    } catch {
      error.textContent = orders.local
        ? "Браузер не смог сохранить заказ. Разрешите локальное хранилище и повторите попытку."
        : "Не удалось подтвердить заказ. Проверьте соединение и повторите попытку.";
      error.hidden = false;
      button.disabled = false;
      button.textContent = "Оформить учебный заказ";
      $("#slot").disabled = false;
    } finally {
      busy = false;
    }
  }
  let history = [];
  async function loadHistory(open = false) {
    if (open)
      show(
        "history",
        "Мои заказы",
        pad(heading("history", "История", "Мои заказы") + "<p>Загружаем…</p>"),
      );
    const version = ++refreshVersion;
    try {
      const list = await orders.list();
      if (version !== refreshVersion || !dialog.open) return;
      const unchanged =
        !open && JSON.stringify(history) === JSON.stringify(list);
      history = list;
      if (panel === "receipt") {
        const fresh = list.find((o) => o.number === receipt.number);
        if (fresh && fresh.status !== receipt.status) renderReceipt(fresh);
        return;
      }
      if (
        panel !== "history" ||
        (unchanged && content.querySelector(".history-list,.empty"))
      )
        return;
      const listHtml = list.length
        ? `<div class="history-list">${list.map((o) => `<button data-action="receipt" data-id="${o.number}"><span><b>Заказ № ${numberLabel(o.number)}</b><small>${dateText(o.date)} · ${esc(o.slot)}</small><small>${esc(orderCampus(o).address)}</small></span><span><b>${o.total} ₽</b><small>${esc(statusNames[o.status])}</small></span></button>`).join("")}</div>`
        : `<div class="empty"><span>${icon("history", 24)}</span><h3>Здесь будут ваши заказы</h3><p>После оформления здесь появятся номер и время выдачи.</p><button class="primary" data-action="menu">В меню</button></div>`;
      show(
        "history",
        "Мои заказы",
        pad(heading("history", "История", "Мои заказы") + listHtml),
      );
    } catch {
      if (panel === "history" && version === refreshVersion)
        show(
          "history",
          "Мои заказы",
          pad(
            '<h2>Мои заказы</h2><p class="error">Не удалось загрузить заказы.</p>' +
              primary("history", "Попробовать ещё раз"),
          ),
        );
    }
  }
  function isKitchen() {
    return (
      location.hash === "#kitchen" ||
      (!location.hash && document.documentElement.dataset.screen === "kitchen")
    );
  }
  const kitchenFilter = $("#kitchen-campus");
  kitchenFilter.innerHTML =
    '<option value="">Все корпуса</option>' +
    campuses
      .map(
        (place) => `<option value="${place.id}">${esc(place.title)}</option>`,
      )
      .join("");
  function kitchenLogin() {
    $(".kitchen-filter").hidden = true;
    $("#kitchen-content").innerHTML =
      '<form id="kitchen-login"><label>Ключ кухни<input type="password" name="key" required autocomplete="current-password"></label><button class="primary">Открыть заказы</button></form>';
  }
  async function refreshKitchen() {
    const version = ++kitchenRevision;
    if (!orders.local && !kitchenKey) {
      kitchenLogin();
      return;
    }
    const box = $("#kitchen-content");
    try {
      const list = await orders.kitchen(kitchenKey, kitchenFilter.value);
      if (version !== kitchenRevision || !isKitchen()) return;
      $(".kitchen-filter").hidden = false;
      const actions = {
        received: "Начать готовить",
        preparing: "Готов к выдаче",
        ready: "Выдать заказ",
      };
      box.innerHTML =
        (orders.local
          ? '<p class="body-copy">Заказы, оформленные в этом браузере.</p>'
          : "") +
        '<button class="secondary" data-action="refresh-kitchen">Обновить</button> ' +
        (orders.local
          ? ""
          : '<button class="secondary" data-action="logout">Выйти</button>') +
        (list.length
          ? list
              .map(
                (o) =>
                  `<article><p class="kitchen-campus-name">${icon("pin", 14)} ${esc(orderCampus(o).address)}</p><h2>№ ${numberLabel(o.number)} · ${esc(o.slot)}</h2><small>${dateText(o.date)} · ${esc(statusNames[o.status])}</small><ul>${o.lines.map((l) => `<li>${esc(l.name)} × ${l.qty}<br><small>${esc(l.details)}</small></li>`).join("")}</ul>${actions[o.status] ? `<button class="primary" data-action="advance" data-number="${o.number}" data-status="${esc(o.status)}">${actions[o.status]}</button>` : ""}</article>`,
              )
              .join("")
          : '<p class="quiet">Новые заказы появятся здесь.</p>');
    } catch (e) {
      if (version !== kitchenRevision || !isKitchen()) return;
      if (!orders.local) {
        kitchenKey = "";
        kitchenLogin();
      } else
        box.innerHTML =
          '<button class="secondary" data-action="refresh-kitchen">Обновить</button>';
      const error = document.createElement("p");
      error.className = "error";
      error.setAttribute("role", "alert");
      error.textContent = e.message;
      box.append(error);
    }
  }
  function route() {
    if (dialog.open) dialog.close();
    editingKey = null;
    const kitchen = isKitchen();
    $("#kitchen").hidden = !kitchen;
    $("#customer").hidden = kitchen;
    if (kitchen) {
      refreshKitchen();
      window.scrollTo(0, 0);
    } else {
      ++kitchenRevision;
      kitchenKey = "";
      renderMenu();
    }
  }
  function openMenu(cat = "all", top = false) {
    close();
    category = cat;
    search.value = "";
    renderMenu();
    if (top) window.scrollTo({ top: 0, behavior: "smooth" });
    else $("#menu").scrollIntoView({ behavior: "smooth" });
  }
  const highlights = $("#highlights");
  const slides = Array.from(highlights.children);
  const pager = Array.from(
    document.querySelectorAll(".highlight-pager button"),
  );
  highlights.addEventListener(
    "scroll",
    () => {
      const active = highlights.scrollLeft > slides[0].clientWidth / 2 ? 1 : 0;
      pager.forEach((button, index) =>
        button.setAttribute("aria-pressed", String(index === active)),
      );
    },
    { passive: true },
  );
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-action]");
    if (!b || busy) return;
    const a = b.dataset.action,
      id = b.dataset.id;
    switch (a) {
      case "highlight": {
        const slide = slides[Number(b.dataset.index)];
        highlights.scrollBy({
          left:
            slide.getBoundingClientRect().left -
            highlights.getBoundingClientRect().left,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
        break;
      }
      case "home":
        openMenu("all", true);
        break;
      case "menu":
        openMenu();
        break;
      case "favorites":
        openMenu("favorites");
        break;
      case "category":
        category = id;
        if (category === "sets") search.value = "";
        renderMenu();
        $(".categories .selected").focus({ preventScroll: true });
        break;
      case "clear":
        search.value = "";
        renderMenu();
        search.focus();
        break;
      case "favorite":
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        write("favorites", [...favorites]);
        renderMenu();
        (
          document.querySelector(
            '[data-action="favorite"][data-id="' + CSS.escape(id) + '"]',
          ) || $(".categories .selected")
        ).focus({ preventScroll: true });
        break;
      case "find":
        close();
        search.scrollIntoView({ block: "center", behavior: "instant" });
        search.focus({ preventScroll: true });
        break;
      case "date":
        day = menu.days.find((d) => d.date === id);
        slot = slotForDay();
        write("day", day.date);
        if (
          category !== "favorites" &&
          category !== "sets" &&
          !day.items.some((d) => d.category === category && d.price !== null)
        )
          category = "all";
        renderMenu();
        $(".week-strip [aria-pressed=true]").focus({ preventScroll: true });
        break;
      case "location":
        openCampus(b);
        break;
      case "pick-campus":
        selectCampus(id);
        break;
      case "reset-campus":
        $("#campus-query").value = "";
        campusResults();
        $("#campus-query").focus();
        break;
      case "dish":
        selectedId = id;
        renderDish();
        break;
      case "set":
        openSet(id);
        break;
      case "group":
        openGroup(Number(b.dataset.group));
        break;
      case "preview-option":
        previewOption(id);
        break;
      case "choose":
        if (meal(selectedId).groups[groupIndex]?.options.includes(id))
          choices[groupIndex] = id;
        backToTray();
        break;
      case "composition":
        showComposition();
        break;
      case "tray":
        backToTray();
        break;
      case "edit-set": {
        const original = lines().find((l) => lineKey(l) === b.dataset.key);
        if (original) openSet(original.id, original);
        break;
      }
      case "save-set":
        saveSet();
        break;
      case "cancel-edit":
        cancelEdit();
        break;
      case "add-set":
        if (
          lines().some(
            (l) =>
              lineKey(l) === lineKey({ id: selectedId, choices }) &&
              l.qty >= 30,
          )
        ) {
          const error = $("#tray-error");
          error.textContent = "В корзине уже 30 таких комплексов.";
          error.hidden = false;
          break;
        }
        change({ id: selectedId, choices: [...choices], qty: 1 }, 1);
        close();
        toast("Комплекс добавлен в корзину");
        break;
      case "plus":
      case "minus": {
        const key = b.dataset.key;
        change(
          lines().find((l) => lineKey(l) === key) || {
            id: key,
            choices: [],
            qty: 1,
          },
          a === "plus" ? 1 : -1,
        );
        const scope = dialog.open ? content : $("#results");
        const item = '[data-key="' + CSS.escape(key) + '"]';
        const next =
          scope.querySelector(
            '[data-action="' + a + '"]' + item + ":not(:disabled)",
          ) ||
          scope.querySelector(item + ":not(:disabled)") ||
          scope.querySelector("button:not(:disabled)");
        next?.focus({ preventScroll: true });
        break;
      }
      case "cart":
        renderCart();
        break;
      case "repeat":
        repeatOrder(false);
        break;
      case "apply-repeat":
        repeatOrder(true);
        break;
      case "back-receipt":
        renderReceipt(receipt);
        break;
      case "submit":
        await checkout();
        break;
      case "history":
        await loadHistory(true);
        break;
      case "receipt": {
        const o = history.find((o) => o.number === Number(id));
        if (o) renderReceipt(o);
        break;
      }
      case "close":
        close();
        break;
      case "refresh-kitchen":
        await refreshKitchen();
        break;
      case "logout":
        kitchenKey = "";
        await refreshKitchen();
        break;
      case "advance":
        b.disabled = true;
        try {
          await orders.advance(
            Number(b.dataset.number),
            b.dataset.status,
            kitchenKey,
          );
        } catch {
          toast("Не удалось обновить заказ");
        }
        await refreshKitchen();
        break;
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "campus-query") campusResults(e.target.value);
  });
  search.addEventListener("input", () => {
    if (category === "sets") category = "all";
    renderMenu();
  });
  document.addEventListener("change", (e) => {
    if (e.target === kitchenFilter) refreshKitchen();
    if (e.target.id === "slot") {
      slot = e.target.value;
      savedSlots[day.date] = slot;
      write(campusKey("pickup-times"), savedSlots);
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id === "kitchen-login") {
      e.preventDefault();
      kitchenKey = new FormData(e.target).get("key");
      refreshKitchen();
    }
  });
  window.addEventListener("hashchange", route);
  function refresh() {
    if (document.hidden) return;
    if (isKitchen()) {
      if (kitchenKey || orders.local) refreshKitchen();
    } else if (panel === "history" || panel === "receipt") loadHistory();
  }
  setInterval(refresh, 10000);
  document.addEventListener("visibilitychange", refresh);
  route();
})();
