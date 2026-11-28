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
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const scrollBehavior = () => reducedMotion.matches ? "instant" : "smooth";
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
  const defaultDate = dateForMenu(menu);
  const daysByDate = new Map(menu.days.map((d) => [d.date, d]));
  const calendarDate = (date) => new Date(date + "T12:00:00Z");
  function offsetDate(date, offset) {
    const result = calendarDate(date);
    result.setUTCDate(result.getUTCDate() + offset);
    return result.toISOString().slice(0, 10);
  }
  function dayForDate(date) {
    return daysByDate.get(date) ?? { date, items: [], sets: [] };
  }
  function restoreDate() {
    const date = read("day", defaultDate);
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date))
      return defaultDate;
    const weekday = calendarDate(date).getUTCDay();
    return weekday >= 1 && weekday <= 6 && offsetDate(date, 0) === date
      ? date
      : defaultDate;
  }
  let day = dayForDate(restoreDate());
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
  const lines = () => carts[day.date] ?? [];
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
    renderWeek();
    updateCartCount(true);
    const menuButton = $("#results").querySelector(
      '[data-action="plus"][data-key="' + CSS.escape(id) + '"]',
    );
    if (menuButton) {
      const control = menuButton.closest(".stepper") || menuButton;
      control.outerHTML = stepper(id, dish(line.id).name, qty);
    }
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
      <div class="dish-info"><div class="dish-card-head"><span class="dish-meta">${esc(labels[d.category])}<i></i>${portion(d)}</span><button class="heart-button${favorite ? " saved" : ""}" data-action="favorite" data-id="${id}" aria-pressed="${favorite}" aria-label="${favorite ? "Убрать из избранного" : "В избранное"}: ${name}">${icon("heart", 18)}</button></div>
      <button class="dish-name" data-action="dish" data-id="${id}"><span class="name-text">${name}</span></button>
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
  const weekRange = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
  function selectDate(date) {
    const changed = day.date !== date;
    day = dayForDate(date);
    slot = slotForDay();
    pending = null;
    write("day", date);
    if (
      category !== "favorites" &&
      category !== "sets" &&
      !day.items.some((d) => d.category === category && d.price !== null)
    )
      category = "all";
    renderMenu(changed);
  }
  function renderWeek() {
    const monday = offsetDate(day.date, 1 - calendarDate(day.date).getUTCDay());
    const dates = Array.from({ length: 6 }, (_, i) => offsetDate(monday, i));
    const range = weekRange.formatRange(calendarDate(monday), calendarDate(dates.at(-1)));
    const label = $("#week-range");
    if (label.textContent !== range) label.textContent = range;
    $(".week-days").innerHTML = dates.map((date) => {
      const count = carts[date]?.reduce((sum, line) => sum + line.qty, 0) ?? 0;
      return `<button data-action="date" data-id="${date}" aria-pressed="${date === day.date}" aria-label="${dateText(date, true)}${count ? ", в корзине: " + count : ""}"><span>${shortWeekday.format(calendarDate(date))}</span><b>${date.slice(-2)}</b>${count ? icon("bag", 12) : ""}</button>`;
    }).join("");
  }
  function unavailableMenu() {
    return `<div class="empty"><span>${icon("calendar", 24)}</span><h3>Меню на ${dateText(day.date)} пока нет</h3><button class="secondary" data-action="available-menu">К доступному меню</button></div>`;
  }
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
  function renderMenu(reveal = false) {
    for (const label of document.querySelectorAll("[data-campus-title]"))
      label.textContent = campus.title;
    for (const button of document.querySelectorAll(".campus-trigger"))
      button.setAttribute(
        "aria-label",
        "Сменить корпус. Сейчас " + campus.title,
      );
    renderWeek();
    const hasMenu = daysByDate.has(day.date);
    highlights.hidden = !hasMenu;
    $(".highlight-pager").hidden = !hasMenu;
    const fix = meal("fix");
    $(".hero").hidden = !fix;
    if (fix) $("#set-price").textContent = fix.price + " ₽";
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
    $(".categories").hidden = !hasMenu;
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
    info.hidden = !query || !hasMenu;
    info.textContent = query
      ? "Поиск по меню · " + dishCount(results.length)
      : "";
    $("#results").classList.toggle("menu-reveal", reveal);
    if (!hasMenu)
      $("#results").innerHTML = unavailableMenu();
    else if (category === "sets")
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
        `<div class="empty"><span>${icon(category === "favorites" ? "heart" : "search", 24)}</span><h3>${category === "favorites" && !query ? "Пока нет избранных блюд на этот день" : "Блюда не найдены"}</h3><p>${category === "favorites" && !query ? "Нажмите сердечко на карточке блюда." : "Попробуйте другое название или категорию."}</p></div>`;
    updateCartCount();
  }
  function updateCartCount(animate = false) {
    const count = lines().reduce((n, l) => n + l.qty, 0);
    for (const badge of [$("#cart-count"), $("#nav-qty")]) {
      if (badge.textContent === String(count)) continue;
      const value = document.createElement("span");
      value.textContent = count;
      if (animate) value.className = "count-change";
      badge.replaceChildren(value);
    }
    $(".cart-button").setAttribute("aria-label", "Корзина, позиций: " + count);
    $("#nav-qty").hidden = !count;
    $(".mobile-nav [data-action=cart]").setAttribute(
      "aria-label",
      count
        ? "Корзина, позиций: " + count + ", " + sum(details()) + " ₽"
        : "Корзина",
    );
  }
  function show(name, title, html) {
    const switching = dialog.open &&
      (panel !== name || dialog.getAttribute("aria-label") !== title);
    if (panel !== name) {
      dialog.scrollTop = 0;
      refreshVersion++;
    }
    panel = name;
    updateNav();
    dialog.classList.toggle("builder-sheet", name === "set");
    dialog.classList.toggle("campus-sheet", name === "location");
    dialog.setAttribute("aria-label", title);
    content.classList.toggle("panel-reveal", switching);
    content.innerHTML = html;
    if (!dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
  }
  function close() {
    if (busy || !dialog.open) return;
    if (panel === "location" && campusOrigin === "cart") returnToCampusOrigin();
    else if (panel === "set" && content.querySelector(".replacement-layout")) backToTray();
    else if (panel === "set" && editingKey !== null) cancelEdit();
    else dialog.close();
  }
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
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
    } else if (panel === "set" && content.querySelector('[data-action="tray"]')) {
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
          const basket = baskets.get(place.id)[day.date] ?? [];
          const total = sum(basket.map((line) => describeLine(day, line)));
          return `<button class="campus-option" data-action="pick-campus" data-id="${place.id}" aria-pressed="${chosen}">
        <span class="campus-option-main"><strong>${esc(place.title)}</strong><span>${esc(place.directions)}</span>
        ${total ? `<small>${icon("bag", 12)} Корзина · ${total} ₽</small>` : ""}</span>
        <span class="campus-choice-mark" aria-hidden="true">${chosen ? icon("check", 14) : ""}</span></button>`;
        })
        .join("") ||
      '<div class="campus-empty"><strong>Корпус не найден</strong><p>Попробуйте название улицы или номер дома.</p><button class="secondary" data-action="reset-campus">Показать все корпуса</button></div>';
  }
  function openCampus() {
    campusOrigin = panel === "cart" ? "cart" : "header";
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
    if (changed && campusOrigin !== "cart")
      toast("Место получения · " + campus.title);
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
      `<p class="dish-photo-heading">${icon(d.category, 16)} ${esc(labels[d.category])} · ${portion(d)}</p>` +
        (photos[d.id]
          ? `<img class="detail-photo" src="${esc(picture(d.id))}" alt="${esc(d.name)}">`
          : "") +
        pad(
          `
      <h2>${esc(d.name)}</h2>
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
    const switching = dialog.open && panel === "set";
    if (switching && selectedId === id) return;
    if (!switching) {
      drafts = {};
      editingKey = original ? lineKey(original) : null;
      if (original) drafts[id] = [...original.choices];
    }
    const set = meal(id);
    selectedId = id;
    choices = drafts[id] ||= set.groups.map((g) => g.options[0]);
    trayScroll = 0;
    trayOffset = 0;
    renderTray(switching ? '.tray-tabs [aria-pressed="true"]' : undefined);
  }
  function trayNutrition() {
    const total = { protein: 0, fat: 0, carbs: 0 };
    for (const id of choices) {
      const { nutrition } = dish(id);
      for (const key of Object.keys(total)) total[key] += nutrition[key];
    }
    const grams = (value) => formatNutrient(Math.round(value * 10) / 10) + " г";
    const kcal = Math.round(4 * total.protein + 9 * total.fat + 4 * total.carbs);
    const metrics = [
      ["Энергия", kcal + " ккал"], ["Белки", grams(total.protein)],
      ["Жиры", grams(total.fat)], ["Углеводы", grams(total.carbs)],
    ];
    return metrics.map(([label, value]) =>
      `<div><strong>${value}</strong><span>${label}</span></div>`
    ).join("");
  }
  function trayMarkup(set, original) {
    const items = choices.map(dish);
    const qty = original?.qty || 1;
    const price = set.price * qty;
    const separate = items.every((item) => Number.isFinite(item.price))
      ? items.reduce((total, item) => total + item.price, 0) * qty : 0;
    const tabs = day.sets.map((s) =>
      `<button data-action="set" data-id="${esc(s.id)}" aria-pressed="${s.id === set.id}">${esc(shortSetName(s))} <span>${s.price} ₽</span></button>`
    ).join("");
    const cards = set.groups.map((group, i) => {
      const item = items[i], action = group.options.length > 1 ? "Заменить" : "Состав";
      return `<button class="mix-card" data-action="group" data-group="${i}" aria-label="${action}. ${esc(group.name)} — ${esc(item.name)}, ${portion(item)}">
        <img class="mix-thumb" src="${esc(picture(item.id))}" alt="">
        <span class="mix-card-body">
          <span class="mix-portion">${portion(item)}</span><strong>${esc(item.name)}</strong>
          <span class="mix-replace">${action}</span>
        </span></button>`;
    }).join("");
    const verb = original ? "Сохранить изменения" : "Добавить в корзину";
    return `<div class="builder-layout mix-layout">
      <header class="tray-topbar">
        <div class="tray-tabs" role="group" aria-label="Вид комплекса">${tabs}</div>
      </header><div class="builder-scroll mix-scroll">
      <div class="mix-stage">
        <p class="tray-caption">Обед из ${dishCount(items.length)}</p>
        <div class="mix-nutrition" role="group" aria-label="Пищевая ценность комплекса на одну порцию">${trayNutrition()}</div>
        <div class="mix-photo" data-set="${esc(set.id)}" aria-hidden="true"></div>
      </div>
      <div class="mix-carousel"><div class="tray-grid mix-rail" aria-label="Блюда комплекса">${cards}</div>
        <div class="mix-arrows"><button data-action="mix-prev" aria-label="Предыдущее блюдо">${icon("back", 14)}</button><button data-action="mix-next" aria-label="Следующее блюдо">${icon("back", 14)}</button></div>
      </div></div>
      <footer class="mix-footer"><p id="tray-error" class="tray-error" role="alert" hidden></p>
        <button class="mix-buy" data-action="${original ? "save-set" : "add-set"}" aria-label="${verb}, ${price} ₽${separate > price ? ", по отдельности " + separate + " ₽" : ""}">
          ${icon(original ? "check" : "plus", 22)} ${original ? "Сохранить · " : ""}${price} ₽
          ${separate > price ? `<s title="Стоимость блюд по отдельности">${separate} ₽</s>` : ""}
        </button></footer></div>`;
  }
  function renderTray(focus) {
    groupIndex = null;
    const set = meal(selectedId);
    const original =
      editingKey === null
        ? null
        : lines().find((l) => lineKey(l) === editingKey);
    show("set", set.name, trayMarkup(set, original));
    $(".builder-scroll").scrollTop = trayScroll;
    $(".tray-grid").scrollLeft = trayOffset;
    const rail = content.querySelector(".mix-rail");
    if (rail) {
      const previous = content.querySelector('[data-action="mix-prev"]');
      const next = content.querySelector('[data-action="mix-next"]');
      const syncArrows = () => {
        previous.disabled = rail.scrollLeft < 1;
        next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1;
      };
      syncArrows();
      rail.addEventListener("scroll", syncArrows, { passive: true });
    }
    if (focus) content.querySelector(focus)?.focus({ preventScroll: true });
  }
  function showTrayDetail(title, html) {
    show(
      "set",
      title,
      `<div class="builder-layout"><header class="chooser-header"><button data-action="tray">${icon("back", 12)} К подносу</button><h2 tabindex="-1">${esc(title)}</h2></header><div class="builder-scroll chooser-body">${html}</div></div>`,
    );
    $(".chooser-header h2").focus({ preventScroll: true });
  }
  function openGroup(i) {
    const group = meal(selectedId).groups[i];
    trayScroll = $(".builder-scroll").scrollTop;
    trayOffset = $(".tray-grid").scrollLeft;
    groupIndex = i;
    if (group.options.length === 1) {
      const d = dish(choices[i]);
      showTrayDetail(group.name,
        `<article class="option-preview"><img src="${esc(picture(d.id))}" alt=""><div><span>${portion(d)}</span><h3>${esc(d.name)}</h3></div></article>
        <details class="option-facts" open><summary>Состав и БЖУ</summary>${nutrition(d)}</details>`);
      return;
    }
    const options = group.options.map((id) => {
      const d = dish(id);
      return `<button class="replacement-choice" data-action="preview-option" data-id="${esc(id)}" aria-pressed="false"
        aria-label="${esc(d.name)}, ${portion(d)}" title="${esc(d.name)}"><img src="${esc(picture(id))}" alt=""></button>`;
    }).join("");
    show("set", "Замена блюда · " + group.name,
      `<section class="replacement-layout" data-set="${esc(selectedId)}">
        <header class="replacement-header"><button class="replacement-back" data-action="tray" aria-label="Вернуться к подносу">${icon("back", 18)}</button></header>
        <div class="replacement-scroll"><div class="replacement-body">
          <article class="replacement-card" aria-live="polite"></article>
          <div class="replacement-rail" role="group" aria-label="Варианты замены">${options}</div>
        </div></div>
        <footer class="replacement-footer"><button data-action="choose">Выбрать блюдо</button></footer>
      </section>`);
    const rail = content.querySelector(".replacement-rail");
    const buttons = Array.from(rail.children);
    previewOption(buttons[group.options.indexOf(choices[i])]);
    rail.addEventListener("scroll", () => {
      if (!rail.isConnected) return;
      const step = buttons[1].offsetLeft - buttons[0].offsetLeft;
      const nearest = buttons[Math.round(rail.scrollLeft / step)];
      if (nearest) previewOption(nearest, false);
    }, { passive: true });
    rail.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const index = buttons.indexOf(event.target);
      const next = buttons[index + (event.key === "ArrowLeft" ? -1 : 1)];
      if (next) {
        next.focus({ preventScroll: true });
        previewOption(next);
      }
    });
    content.querySelector(".replacement-back").focus({ preventScroll: true });
  }
  function previewOption(option, center = true) {
    const rail = option.parentElement;
    if (center) rail.scrollLeft = option.offsetLeft - (rail.clientWidth - option.offsetWidth) / 2;
    if (option.getAttribute("aria-pressed") === "true") return;
    const previous = rail.querySelector('[aria-pressed="true"]');
    previous?.setAttribute("aria-pressed", "false");
    option.setAttribute("aria-pressed", "true");
    const d = dish(option.dataset.id);
    const card = content.querySelector(".replacement-card");
    card.classList.toggle("option-reveal", Boolean(previous));
    card.innerHTML = `
      <img class="replacement-photo" src="${esc(picture(d.id))}" alt="">
      <div class="replacement-description"><span>${portion(d)}</span><h2>${esc(d.name)}</h2></div>
      <details class="replacement-facts"><summary>Состав и БЖУ</summary><div>${nutrition(d)}</div></details>
      <span class="replacement-price" title="Доплата за замену"><span class="replacement-sr">Доплата за замену </span>0 ₽</span>`;
    content.querySelector('[data-action="choose"]').dataset.id = d.id;
  }
  function backToTray() {
    renderTray(`[data-action="group"][data-group="${groupIndex}"]`);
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
            : daysByDate.has(day.date)
              ? `<div class="empty"><span>${icon("bag", 24)}</span><h3>Что возьмём на обед?</h3><p>Добавьте блюда из меню на ${dateText(day.date)}.</p><button class="primary" data-action="menu">Выбрать блюда</button></div>`
              : unavailableMenu()),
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
    const changed = category !== cat || Boolean(search.value);
    category = cat;
    search.value = "";
    renderMenu(changed);
    if (top) window.scrollTo({ top: 0, behavior: scrollBehavior() });
    else $("#menu").scrollIntoView({ behavior: scrollBehavior() });
  }
  const highlights = $("#highlights");
  const weekStrip = $(".week-strip");
  let swipeStart;
  weekStrip.addEventListener("touchstart", (event) => {
    swipeStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  weekStrip.addEventListener("touchcancel", () => { swipeStart = null; });
  weekStrip.addEventListener("touchend", (event) => {
    const start = swipeStart;
    swipeStart = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (event.cancelable) event.preventDefault();
    selectDate(offsetDate(day.date, dx < 0 ? 7 : -7));
  }, { passive: false });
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
          behavior: scrollBehavior(),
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
      case "category": {
        if (category === id) break;
        const oldBounds = reducedMotion.matches
          ? null
          : $(".categories .selected").getBoundingClientRect();
        category = id;
        if (category === "sets") search.value = "";
        renderMenu(true);
        const active = $(".categories .selected");
        if (oldBounds) {
          const bounds = active.getBoundingClientRect();
          active.style.setProperty("--tab-offset", (oldBounds.left - bounds.left) + "px");
          active.style.setProperty("--tab-scale", oldBounds.width / bounds.width);
          active.classList.add("tab-change");
        }
        active.focus({ preventScroll: true });
        break;
      }
      case "clear":
        search.value = "";
        renderMenu();
        search.focus();
        break;
      case "favorite": {
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        write("favorites", [...favorites]);
        if (category === "favorites") {
          renderMenu();
          $(".categories .selected").focus({ preventScroll: true });
        } else {
          const saved = favorites.has(id);
          b.classList.toggle("saved", saved);
          b.setAttribute("aria-pressed", String(saved));
          b.setAttribute("aria-label", (saved ? "Убрать из избранного: " : "В избранное: ") + dish(id).name);
        }
        break;
      }
      case "prev-week":
      case "next-week":
        selectDate(offsetDate(day.date, a === "prev-week" ? -7 : 7));
        break;
      case "available-menu":
      case "date":
        if (a === "available-menu") close();
        selectDate(a === "date" ? id : defaultDate);
        $(".week-strip [aria-pressed=true]").focus({ preventScroll: a === "date" });
        break;
      case "location":
        openCampus();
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
      case "mix-prev":
      case "mix-next": {
        const rail = $(".mix-rail");
        const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
        rail.scrollBy({ left: (a === "mix-next" ? 1 : -1) * step,
          behavior: scrollBehavior() });
        break;
      }
      case "group":
        openGroup(Number(b.dataset.group));
        break;
      case "preview-option":
        previewOption(b);
        break;
      case "choose":
        if (meal(selectedId).groups[groupIndex]?.options.includes(id))
          choices[groupIndex] = id;
        backToTray();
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
        next?.closest(".stepper")?.querySelector("span").classList.add("count-change");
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
