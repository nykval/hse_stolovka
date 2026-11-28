"use strict";
(() => {
  const {
    campuses,
    defaultCampus,
    findCampus,
    labels,
    photos,
    heroPhotos,
    mobileHeroPhotos = [],
    featured,
    slots,
    statusNames,
    dateText,
    catalogForDay,
    dateForMenu,
    dayForDate,
    menuDatesForCampus,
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
  const siteIcon = document.querySelector('link[rel="icon"]').href;
  const assetRoot = new URL("./assets/food/", siteIcon);
  const picture = (id) => photos[id] ? new URL(photos[id] + ".webp", assetRoot).href : siteIcon;
  const setPicture = (id) => new URL("../" + id + "-lunch.webp", assetRoot).href;
  const heroPicture = (id, directory = "") =>
    new URL("../hero/" + directory + id + ".webp?v=studio-series", assetRoot).href;
  const dialog = $("dialog"),
    content = $("#sheet-content"),
    sheetHandle = $(".sheet-handle"),
    search = $("#search");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const mobileSheet = matchMedia("(max-width: 650px)");
  // A dialog opened by touch can still receive :focus-visible in Safari.
  document.addEventListener("pointerdown", () => {
    document.documentElement.classList.add("pointer-input");
  }, true);
  document.addEventListener("keydown", (event) => {
    if (!event.metaKey && !event.altKey && !event.ctrlKey)
      document.documentElement.classList.remove("pointer-input");
  }, true);
  const scrollBehavior = () => reducedMotion.matches ? "instant" : "smooth";
  const categoryNames = {
    ...labels,
    today: "Меню дня",
    sets: "Комплексы",
  };
  const categories = $(".categories");
  const categoryOrder = ["today", "breakfast", "sets", "soups", "mains", "salads", "sides", "drinks", "bread"];
  categories.innerHTML = categoryOrder.map((id) =>
    `<button type="button" data-action="category" data-id="${id}">${icon(id === "today" ? "calendar" : id, 16)}${esc(categoryNames[id])}</button>`
  ).join("");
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
  let campus = findCampus(read("campus", defaultCampus.id)) || defaultCampus;
  const selectedMenuDates = new Map();
  const dateForCampus = (place) => selectedMenuDates.get(place.id) || dateForMenu();
  let day, catalog, available;
  function loadMenuDay() {
    day = dayForDate(dateForCampus(campus), campus.id);
    catalog = catalogForDay(day);
    available = new Set(day.items.filter((d) => d.price !== null).map((d) => d.id));
  }
  loadMenuDay();
  const campusKey = (name, place = campus) =>
    place.id === defaultCampus.id ? name : name + "-" + place.id;
  const baskets = new Map(
    campuses.map((place) => {
      const saved = read(campusKey("carts", place), {});
      const restored = {};
      for (const [date, lines] of Object.entries(saved)) {
        if (!Array.isArray(lines) || !lines.length) continue;
        const menuDay = dayForDate(date, place.id);
        if (menuDay) restored[date] = lines.filter((line) => describeLine(menuDay, line));
      }
      return [place.id, restored];
    }),
  );
  let carts = baskets.get(campus.id);
  const orderCampus = (order) => findCampus(order.campusId) || defaultCampus;
  const favoriteIds = read("favorites", []);
  const favorites = new Set(Array.isArray(favoriteIds) ? favoriteIds : []);
  let dishOrigin = null;
  let savedSlots = read(campusKey("pickup-times"), {}) || {};
  let campusOrigin = "";
  let campusPreview = campus, campusMap = null, campusPhotoIndex = 0;
  const campusAssets = new URL("../campuses/", assetRoot);
  const slotForDay = () =>
    slots.includes(savedSlots[day.date]) ? savedSlots[day.date] : "";
  function saveSlot(slot) {
    if (slot) savedSlots[day.date] = slot;
    else delete savedSlots[day.date];
    write(campusKey("pickup-times"), savedSlots);
  }
  let category = "today",
    catalogCategory = "today",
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
  const lines = () => carts[day.date] ??= [];
  const details = () =>
    lines()
      .map((l) => describeLine(day, l))
      .filter(Boolean);
  const sum = (list) => list.reduce((total, l) => total + l.price * l.qty, 0);
  const dish = (id) => catalog.get(id);
  const meal = (id) => day.sets.find((s) => s.id === id);
  const keyAttr = (key) => esc(key);
  const numberLabel = (n) => Number(n).toLocaleString("ru-RU");
  const orderNumber = (order) => esc(order.pickupCode ?? numberLabel(order.number));
  const cellLabel = (order) => order.status === "ready" && order.pickupCell
    ? "Ячейка № " + order.pickupCell : "";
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
    if (!lines().length) saveSlot("");
    write(campusKey("carts"), carts);
    updateCartCount(true);
    for (const button of document.querySelectorAll(
      '.dish-card [data-action="plus"][data-key="' + CSS.escape(id) + '"]',
    )) {
      const control = button.closest(".stepper") || button;
      control.outerHTML = stepper(id, dish(line.id).name, qty);
    }
    if (panel === "cart") updateCartRow(id);
    if (panel === "dish") renderDish();
  }
  function dishPurchase(d, detail = false) {
    if (!available.has(d.id)) {
      const label = d.category === "breakfast" ? "Закончились" : "Закончилось";
      return `<span class="sold-out">${label}</span>`;
    }
    const qty = lines().find((line) => line.id === d.id)?.qty || 0;
    const control = detail && !qty
      ? `<button class="primary" data-action="plus" data-key="${esc(d.id)}">В корзину</button>`
      : stepper(d.id, d.name, qty);
    return `<b>${d.price} ₽</b>${control}`;
  }
  function card(d, index) {
    const id = esc(d.id),
      name = esc(d.name),
      favorite = favorites.has(d.id);
    return `<article class="dish-card${photos[d.id] ? "" : " compact-card"}">
      ${photos[d.id] ? `<button class="photo-button food-photo" data-action="dish" data-id="${id}" aria-label="Подробнее: ${name}"><img loading="${index < 4 ? "eager" : "lazy"}" src="${esc(picture(d.id))}" alt="${name}"></button>` : ""}
      <div class="dish-info"><div class="dish-card-head"><span class="dish-meta">${esc(labels[d.category])}<i></i>${portion(d)}</span><button class="heart-button${favorite ? " saved" : ""}" data-action="favorite" data-id="${id}" aria-pressed="${favorite}" aria-label="${favorite ? "Убрать из избранного" : "В избранное"}: ${name}">${icon("heart", 18)}</button></div>
      <button class="dish-name" data-action="dish" data-id="${id}"><span class="name-text">${name}</span></button>
      <div class="price-row">${dishPurchase(d)}</div></div></article>`;
  }
  function rank(d) {
    if (d.category === "bread" || d.id === "chay-v-assortimente") return 110;
    const i = featured.indexOf(d.id);
    return i >= 0 ? i : photos[d.id] ? 50 : 100;
  }
  function compareDishes(a, b) {
    return Number(available.has(b.id)) - Number(available.has(a.id)) || rank(a) - rank(b);
  }
  const plurals = new Intl.PluralRules("ru");
  function dishCount(n) {
    const forms = { one: "блюдо", few: "блюда" };
    return n + " " + (forms[plurals.select(n)] || "блюд");
  }
  function updateNav() {
    const active =
      panel === "receipt" || panel === "history" || panel === "repeat"
        ? "history"
        : panel === "cart" || (panel === "set" && editingKey !== null)
          ? "cart"
          : panel === "favorites" || (panel === "dish" && dishOrigin?.panel === "favorites")
            ? "favorites"
            : "menu";
    for (const el of document.querySelectorAll(".mobile-nav button")) {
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
  const foodSections = ["mains", "soups", "salads", "sides", "breakfast", "drinks", "bread"];
  function foodSection(key, items) {
    const title = esc(categoryNames[key]);
    const cards = items.map(card).join("");
    return `<section class="food-section" aria-labelledby="heading-${key}">
      <div class="food-section-head"><h3 id="heading-${key}">${title}</h3>
        <button class="all-dishes-link" data-action="all-dishes" data-id="${key}" aria-haspopup="dialog" aria-label="Все блюда в категории «${title}»">Все</button>
      </div>
      <div class="food-rail">${cards}</div></section>`;
  }
  function renderHighlights() {
    const highlights = $("#highlights");
    for (const button of highlights.querySelectorAll('[data-action="set"]')) {
      const set = meal(button.dataset.id);
      button.closest(".lunch-feature").hidden = !set;
      if (set) {
        button.textContent = set.price + " ₽";
        button.setAttribute("aria-label", "Собрать " + set.name + " за " + set.price + " ₽");
      }
    }
    const pick =
      (available.has(day.specialId) && dish(day.specialId)) ||
      day.items.find((d) => d.price !== null && dailyPicks.has(d.id)) ||
      day.items.find((d) => d.price !== null && photos[d.id]) ||
      day.items.find((d) => d.price !== null);
    if (pick) $("#daily-tabletop-swatch").dataset.id = photos[pick.id]?.split("/").pop() || pick.id;
    for (const dailySlide of highlights.querySelectorAll(".daily-feature")) {
      dailySlide.hidden = !pick;
      if (!pick) continue;
      const dailyPick = dailySlide.querySelector(".feature-price");
      dailySlide.dataset.id = pick.id;
      dailyPick.dataset.id = pick.id;
      dailyPick.setAttribute("aria-label", "Подробнее: " + pick.name + ", " + portion(pick) + ", " + pick.price + " ₽");
      const photo = dailySlide.querySelector(".feature-photo");
      const source = dailySlide.querySelector("source");
      if (mobileHeroPhotos.includes(pick.id)) source.srcset = heroPicture(pick.id, "mobile/");
      else source.removeAttribute("srcset");
      const src = heroPhotos.includes(pick.id) ? heroPicture(pick.id) : picture(pick.id);
      if (photo.src !== src) photo.src = src;
      dailySlide.querySelector(".feature-heading p").textContent = "Блюдо дня · " + dateText(day.date);
      dailySlide.querySelector("h2").textContent = pick.name;
      dailyPick.textContent = pick.price + " ₽";
    }
  }
  function initHighlights() {
    renderHighlights();
    const highlights = $("#highlights");
    const slides = Array.from(highlights.children);
    const pager = Array.from(document.querySelectorAll(".highlight-pager button"));
    const visible = slides.filter((slide) => !slide.hidden);
    highlights.hidden = visible.length === 0;
    $(".highlight-pager").hidden = visible.length < 2;
    new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("feature-in-view", entry.isIntersecting);
    }).observe(highlights.closest(".feature-deck"));
    pager.forEach((button, index) => {
      button.hidden = slides[index].hidden;
      button.setAttribute("aria-pressed", String(slides[index] === visible[0]));
    });
    if (visible.length > 1) {
      initHighlightLoop(highlights, visible, pager.filter((button) => !button.hidden));
    } else if (visible.length) {
      setFeatureTopColor(visible[0]);
    }
  }
  function setFeatureTopColor(slide) {
    const shade = getComputedStyle(slide).getPropertyValue("--feature-shade");
    document.body.style.setProperty("--feature-top-color", `rgb(${shade})`);
  }
  function renderMenuDates() {
    const dates = menuDatesForCampus(campus.id);
    $(".menu-date-picker").hidden = !dates.length;
    if (!dates.length) return;
    const today = dateForMenu();
    if (!dates.includes(today)) dates.push(today);
    const picker = $("#menu-date");
    picker.replaceChildren(...dates.sort().map((date) => new Option(dateText(date, true), date)));
    picker.value = day.date;
    $("#menu-date-source").textContent = day.sourceDate && day.date !== day.sourceDate
      ? "По меню за " + dateText(day.sourceDate) : "";
  }
  function refreshMenuDay() {
    loadMenuDay();
    pending = null;
    renderMenuDates();
    renderHighlights();
    renderMenu();
  }
  $("#menu-date").addEventListener("change", (event) => {
    selectedMenuDates.set(campus.id, event.target.value);
    refreshMenuDay();
  });
  function renderMenu(reveal = false) {
    for (const label of document.querySelectorAll("[data-campus-title]"))
      label.textContent = campus.title;
    $(".feature-location").setAttribute("aria-label", "Сменить корпус. Сейчас " + campus.title);
    updateNav();
    for (const chip of categories.children)
      chip.setAttribute("aria-pressed", String(chip.dataset.id === category));
    const query = normalize(search.value);
    $('[data-action="clear"]').hidden = !search.value;
    const results = Array.from(catalog.values())
      .filter(
        (d) =>
          (category === "today" || category === d.category) &&
          (category === "breakfast" || available.has(d.id)) &&
          normalize(d.name).includes(query),
      )
      .sort(compareDishes);
    const info = $("#result-info");
    info.hidden = !query;
    info.textContent = query
      ? "Поиск по меню · " + dishCount(results.length)
      : "";
    const container = $("#results");
    container.classList.toggle("menu-reveal", reveal);
    if (category === "sets")
      container.innerHTML =
        `<div class="set-grid">${day.sets.map(setCard).join("")}</div>`;
    else if (results.length) {
      const sections = category === "today" ? foodSections : [category];
      container.innerHTML = sections
        .map((key) => {
          const items = results.filter((d) => d.category === key);
          return items.length ? foodSection(key, items) : "";
        })
        .join("");
    } else {
      const title = query ? "Блюда не найдены" : "Сегодня нет доступных блюд";
      container.innerHTML =
        `<div class="empty"><span>${icon("search", 24)}</span><h3>${title}</h3><p>Попробуйте другое название или категорию.</p><button class="secondary" data-action="all-dishes" aria-haspopup="dialog">Все блюда</button></div>`;
    }
    updateCartCount();
  }
  function updateCartCount(animate = false) {
    const count = lines().reduce((n, l) => n + l.qty, 0);
    const badge = $("#nav-qty");
    if (badge.textContent !== String(count)) {
      const value = document.createElement("span");
      value.textContent = count;
      if (animate) value.className = "count-change";
      badge.replaceChildren(value);
    }
    badge.hidden = !count;
    $(".mobile-nav [data-action=cart]").setAttribute(
      "aria-label",
      count
        ? "Корзина, позиций: " + count + ", " + sum(details()) + " ₽"
        : "Корзина",
    );
  }
  function show(name, title, html) {
    if (name !== "location") releaseCampusMap();
    const switching = dialog.open &&
      (panel !== name || dialog.getAttribute("aria-label") !== title);
    if (!dialog.open || panel !== name) {
      resetSheetPull();
      dialog.classList.remove("sheet-closing");
      dialog.scrollTop = 0;
      refreshVersion++;
    }
    panel = name;
    updateNav();
    dialog.classList.toggle("builder-sheet", name === "set");
    dialog.classList.toggle("campus-sheet", name === "location");
    dialog.classList.toggle("cart-sheet", name === "cart");
    dialog.classList.toggle("dish-sheet", name === "dish");
    dialog.classList.toggle("bottom-sheet", ["dish", "receipt", "history"].includes(name));
    dialog.setAttribute("aria-label", title);
    content.classList.toggle("panel-reveal", switching);
    content.innerHTML = html;
    if (!dialog.open) {
      dialog.showModal();
      if (name === "dish") {
        content.querySelector("h2").focus({ preventScroll: true });
        dialog.scrollTop = 0;
      }
      document.body.style.overflow = "hidden";
    }
  }
  function close() {
    if (busy || !dialog.open) return;
    if (panel === "location" && !$("#campus-viewer").hidden) closeCampusPhoto();
    else if (panel === "location" && campusOrigin === "cart") returnToCampusOrigin();
    else if (panel === "set" && content.querySelector(".replacement-layout")) backToTray();
    else if (panel === "set" && editingKey !== null) cancelEdit();
    else if (isSwipeSheet()) dismissSheet();
    else dialog.close();
  }
  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    releaseCampusMap();
    resetSheetPull();
    dialog.classList.remove("sheet-closing");
    panel = "";
    dishOrigin = null;
    updateNav();
    refreshVersion++;
    document.body.style.overflow = "";
  });
  dialog.addEventListener("cancel", (e) => {
    if (busy) e.preventDefault();
    else if (panel === "location" && !$("#campus-viewer").hidden) {
      e.preventDefault();
      closeCampusPhoto();
    }
    else if (isSwipeSheet()) {
      e.preventDefault();
      dismissSheet();
    } else if (panel === "location" && campusOrigin === "cart") {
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
      openReceipt(receipt);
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
  let sheetTouchStart = null, sheetPull = 0, sheetWheelEnd, wheelCanPull;
  let handlePointer = null, suppressHandleClick = false;
  function isSwipeSheet() {
    return dialog.matches(".bottom-sheet, .cart-sheet");
  }
  function canPullContent(target) {
    return content.contains(target) && dialog.scrollTop <= 0 &&
      !(target.closest(".cart-scroll")?.scrollTop > 0) && !target.closest(".cart-times");
  }
  function resetSheetPull() {
    clearTimeout(sheetWheelEnd);
    sheetWheelEnd = undefined;
    sheetTouchStart = null;
    handlePointer = null;
    sheetPull = 0;
    dialog.classList.remove("sheet-dragging");
    dialog.style.removeProperty("--sheet-pull");
    dialog.style.removeProperty("--sheet-shade");
  }
  function moveSheet(distance) {
    const height = dialog.offsetHeight;
    sheetPull = Math.max(0, Math.min(distance, height));
    dialog.style.setProperty("--sheet-pull", sheetPull + "px");
    dialog.style.setProperty("--sheet-shade", 1 - sheetPull / height);
    dialog.classList.add("sheet-dragging");
  }
  function dismissSheet() {
    if (panel === "dish" && dishOrigin) {
      if (dishOrigin.panel === "catalog") renderCatalog();
      else renderFavorites();
      dialog.scrollTop = dishOrigin.scrollTop;
      dishOrigin = null;
      content.querySelector('.dish-name[data-id="' + CSS.escape(selectedId) + '"]')?.focus({ preventScroll: true });
      return;
    }
    if (!mobileSheet.matches && !sheetPull) {
      dialog.close();
      return;
    }
    if (dialog.classList.contains("sheet-closing")) return;
    dialog.classList.add("sheet-closing");
    resetSheetPull();
    const slide = dialog.getAnimations().find((animation) => animation.transitionProperty === "transform");
    const finish = () => {
      if (dialog.open && dialog.classList.contains("sheet-closing")) dialog.close();
    };
    if (slide) slide.finished.then(finish, finish);
    else finish();
  }
  function finishSheetPull() {
    const threshold = Math.min(96, dialog.offsetHeight / 4);
    if (!busy && sheetPull >= threshold) close();
    else resetSheetPull();
  }
  sheetHandle.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || busy || dialog.classList.contains("sheet-closing")) return;
    resetSheetPull();
    suppressHandleClick = false;
    handlePointer = { id: event.pointerId, startY: event.clientY };
    sheetHandle.setPointerCapture(event.pointerId);
  });
  sheetHandle.addEventListener("pointermove", (event) => {
    if (handlePointer?.id !== event.pointerId) return;
    const distance = event.clientY - handlePointer.startY;
    if (Math.abs(distance) < 6 && !suppressHandleClick) return;
    suppressHandleClick = true;
    moveSheet(distance);
  });
  sheetHandle.addEventListener("pointerup", (event) => {
    if (handlePointer?.id !== event.pointerId) return;
    const distance = event.clientY - handlePointer.startY;
    handlePointer = null;
    if (Math.abs(distance) < 6 && !suppressHandleClick) return;
    suppressHandleClick = true;
    moveSheet(distance);
    finishSheetPull();
  });
  sheetHandle.addEventListener("lostpointercapture", (event) => {
    if (handlePointer?.id === event.pointerId) resetSheetPull();
  });
  sheetHandle.addEventListener("click", (event) => {
    // A short drag snaps back. Only a tap or keyboard activation should act as a click.
    if (suppressHandleClick && event.detail) event.stopPropagation();
    suppressHandleClick = false;
  });
  dialog.addEventListener("touchstart", (event) => {
    if (!isSwipeSheet() || busy || event.target === sheetHandle || dialog.classList.contains("sheet-closing")) return;
    resetSheetPull();
    if (event.touches.length === 1 && canPullContent(event.target))
      sheetTouchStart = event.touches[0];
  }, { passive: true });
  dialog.addEventListener("touchmove", (event) => {
    if (!sheetTouchStart) return;
    if (event.touches.length !== 1 || !event.cancelable) {
      resetSheetPull();
      return;
    }
    const { clientX, clientY } = event.touches[0];
    const dx = Math.abs(clientX - sheetTouchStart.clientX);
    const dy = clientY - sheetTouchStart.clientY;
    if (!dialog.classList.contains("sheet-dragging")) {
      if (Math.max(dx, Math.abs(dy)) < 6) return;
      if (dy <= dx) {
        sheetTouchStart = null;
        return;
      }
    }
    event.preventDefault();
    moveSheet(dy);
  }, { passive: false });
  dialog.addEventListener("touchend", (event) => {
    if (!sheetTouchStart) return;
    if (dialog.classList.contains("sheet-dragging"))
      moveSheet(event.changedTouches[0].clientY - sheetTouchStart.clientY);
    finishSheetPull();
  });
  dialog.addEventListener("touchcancel", resetSheetPull);
  dialog.addEventListener("wheel", (event) => {
    if (!isSwipeSheet() || busy || !dialog.open || !mobileSheet.matches || sheetTouchStart || handlePointer ||
        dialog.classList.contains("sheet-closing") || event.ctrlKey ||
        (!content.contains(event.target) && event.target !== sheetHandle)) return;
    // A scroll that started inside the description stays a scroll until it stops.
    if (!sheetWheelEnd)
      wheelCanPull = (event.target === sheetHandle || canPullContent(event.target)) && -event.deltaY > Math.abs(event.deltaX);
    clearTimeout(sheetWheelEnd);
    sheetWheelEnd = setTimeout(finishSheetPull, 160);
    if (!wheelCanPull || !event.cancelable) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? dialog.clientHeight : 1;
    moveSheet(sheetPull - event.deltaY * unit);
    if (sheetPull === 0) wheelCanPull = false;
  }, { passive: false });
  const pad = (html, simple = true) =>
    `<div class="sheet-pad${simple ? " simple" : ""}">${html}</div>`;
  const heading = (symbol, tag, title) =>
    `<p class="eyeline">${icon(symbol, 16)} ${esc(tag)}</p><h2>${esc(title)}</h2>`;
  const primary = (action, text) =>
    `<button class="primary full" data-action="${action}">${esc(text)}</button>`;
  const campusPhoto = (place, index) => new URL((place.photoDirectory || place.id) + "/" + (index + 1) + ".webp", campusAssets).href;
  function releaseCampusMap() {
    campusMap?.destroy();
    campusMap = null;
  }
  function renderCampusList() {
    $("#campus-results").innerHTML = campuses.map((place) => {
      const date = dateForCampus(place);
      const basket = baskets.get(place.id)[date] ?? [];
      const menuDay = dayForDate(date, place.id);
      const total = sum(basket.map((line) => describeLine(menuDay, line)).filter(Boolean));
      return `<button class="campus-option" data-action="preview-campus" data-id="${place.id}">
        <img src="${campusPhoto(place, 0)}" alt="" width="56" height="56">
        <span><strong>${esc(place.title)}</strong><small>${total ? "Корзина · " + total + " ₽" : esc(place.address)}</small></span>
        ${place.id === campus.id ? '<span class="campus-selected" aria-label="Выбранный корпус">' + icon("check", 16) + '</span>' : icon("back", 12)}</button>`;
    }).join("");
  }
  const campusClock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Moscow", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  });
  function hoursForCampusDate(place, date) {
    const weekday = new Date(date).getUTCDay();
    if (weekday === 0) return null;
    return place.hours[weekday === 6 ? 1 : 0];
  }
  function campusSchedule(place) {
    const local = campusClock.formatToParts(new Date());
    const part = (type) => local.find((item) => item.type === type).value;
    const date = Date.UTC(Number(part("year")), Number(part("month")) - 1, Number(part("day")));
    const time = part("hour") + ":" + part("minute");
    return { date, time, today: hoursForCampusDate(place, date) };
  }
  function campusHours(place) {
    const { today, time } = campusSchedule(place);
    if (!today) return "Сегодня выходной";
    const [opens, closes] = today.split("–");
    if (time < opens) return "С " + opens;
    return time < closes ? "До " + closes : "Уже закрыто";
  }

  // Illustrative hourly levels from 08:00 through 20:00 for the teaching menu.
  const firstProfileHour = 8;
  const occupancyProfile = [18, 23, 34, 56, 83, 96, 80, 60, 44, 32, 25, 19, 14];
  const occupancyCard = $(".occupancy-card");
  const occupancyChart = $(".occupancy-chart");
  const occupancyHint = $(".occupancy-hint");
  const occupancyDate = new Intl.DateTimeFormat("ru-RU", {
    weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
  });
  const occupancyToday = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric", month: "long", timeZone: "UTC",
  });
  const hourLabel = (hour) => String(hour).padStart(2, "0");
  let viewedOccupancyDate = null;
  let occupancyHintTimer;
  function occupancyLevel(level) {
    if (level >= 75) return "Многолюдно";
    return level >= 40 ? "Умеренная нагрузка" : "В зале свободно";
  }
  function selectOccupancyHour(button = null) {
    clearTimeout(occupancyHintTimer);
    const previous = occupancyChart.querySelector('[aria-pressed="true"]');
    previous?.setAttribute("aria-pressed", "false");
    if (!button || button === previous) {
      occupancyHint.hidden = true;
      return;
    }
    button.setAttribute("aria-pressed", "true");
    occupancyHint.querySelector("span").textContent = button.dataset.interval;
    occupancyHint.querySelector("strong").textContent = button.dataset.load;
    const center = button.offsetLeft + button.offsetWidth / 2;
    occupancyHint.style.setProperty("--hour-center", 100 * center / occupancyChart.clientWidth + "cqi");
    occupancyHint.style.setProperty("--load", button.style.getPropertyValue("--load"));
    occupancyHint.hidden = false;
    occupancyHintTimer = setTimeout(selectOccupancyHour, 10_000);
  }
  function changeOccupancyDay(step) {
    const { date } = campusSchedule(campus);
    const next = (viewedOccupancyDate ?? date) + step * 86_400_000;
    viewedOccupancyDate = next === date ? null : next;
    renderOccupancy();
  }
  occupancyCard.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button?.hasAttribute("data-day-step")) changeOccupancyDay(Number(button.dataset.dayStep));
    if (button?.hasAttribute("data-hour")) selectOccupancyHour(button);
  });
  document.addEventListener("click", (event) => {
    if (!occupancyHint.hidden && !event.target.closest(".occupancy-plot")) selectOccupancyHour();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !occupancyHint.hidden) selectOccupancyHour();
  });
  let occupancyTouch;
  occupancyCard.addEventListener("touchstart", (event) => {
    occupancyTouch = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  occupancyCard.addEventListener("touchcancel", () => { occupancyTouch = null; });
  occupancyCard.addEventListener("touchend", (event) => {
    if (!occupancyTouch) return;
    const dx = event.changedTouches[0].clientX - occupancyTouch.clientX;
    const dy = event.changedTouches[0].clientY - occupancyTouch.clientY;
    occupancyTouch = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (event.cancelable) event.preventDefault();
    changeOccupancyDay(dx < 0 ? 1 : -1);
  }, { passive: false });
  function renderOccupancyHours(range) {
    const [opens, closes] = range.split("–");
    const bars = [];
    for (let hour = Number(opens.slice(0, 2)); hourLabel(hour) + ":00" < closes; hour++) {
      const label = hourLabel(hour);
      const start = label + ":00" < opens ? opens : label + ":00";
      const nextHour = hourLabel(hour + 1) + ":00";
      const interval = start + "–" + (nextHour < closes ? nextHour : closes);
      const level = occupancyProfile[hour - firstProfileHour] ?? occupancyProfile.at(-1);
      const description = occupancyLevel(level);
      bars.push(`<button type="button" data-hour="${hour}" data-interval="${interval}" data-load="${description}" style="--load:${level / 100}"
        aria-label="${interval}, ${description}" aria-pressed="false">
        <span class="occupancy-bar"></span><span>${label}</span></button>`);
    }
    occupancyChart.innerHTML = bars.join("");
  }
  function renderOccupancy() {
    const { date, time } = campusSchedule(campus);
    const viewed = viewedOccupancyDate ?? date;
    const isToday = viewed === date;
    const range = hoursForCampusDate(campus, viewed);
    const scheduleKey = [campus.id, viewed, isToday].join("/");
    if (scheduleKey !== occupancyChart.dataset.schedule) {
      occupancyChart.dataset.schedule = scheduleKey;
      $("#occupancy-date").textContent = isToday ? "Сегодня, " + occupancyToday.format(date) : occupancyDate.format(viewed);
      $("#occupancy-hours").textContent = range ? range + " МСК" : "Выходной";
      selectOccupancyHour();
      $(".occupancy-plot").hidden = !range;
      if (range) renderOccupancyHours(range);
      else occupancyChart.replaceChildren();
      $(".occupancy").hidden = false;
    }
    if (!isToday || !range) return;
    const [opens, closes] = range.split("–");
    const hour = Number(time.slice(0, 2));
    const active = time >= opens && time < closes ? occupancyChart.querySelector(`[data-hour="${hour}"]`) : null;
    const previous = occupancyChart.querySelector("[aria-current]");
    if (active !== previous) {
      previous?.removeAttribute("aria-current");
      active?.setAttribute("aria-current", "time");
    }
  }
  function toggleCampusCard(collapsed) {
    const card = $("#campus-card");
    card.classList.toggle("folded", collapsed);
    $("#campus-detail").inert = collapsed;
    const handle = $(".campus-handle");
    handle.setAttribute("aria-expanded", String(!collapsed));
    handle.setAttribute("aria-label", collapsed ? "Развернуть карточку" : "Свернуть карточку");
  }
  function previewCampus(place, focus = false) {
    campusPreview = place;
    const gallery = place.photos.map((caption, i) =>
      `<button data-action="campus-photo" data-index="${i}" aria-label="Открыть фото: ${esc(caption)}"><img src="${campusPhoto(place, i)}" alt="${esc(caption)}" draggable="false"></button>`
    ).join("");
    const route = "https://yandex.ru/maps/?mode=routes&rtt=pd&rtext=~" + place.coordinates.join(",");
    $(".campus-fold-title > span").textContent = place.title;
    $(".campus-detail-inner").innerHTML = `<div class="campus-gallery" role="group" aria-label="Фотографии корпуса">${gallery}</div>
      <div class="campus-card-copy"><h2 tabindex="-1">${esc(place.title)}</h2><p class="campus-address">Москва, ${esc(place.address)}</p>
      <div class="campus-chips"><button data-action="campus-hours" aria-controls="campus-hours" aria-expanded="false">${icon("clock", 17)} ${campusHours(place)}</button>
      <a href="${route}" target="_blank" rel="noopener noreferrer">${icon("pin", 17)} Маршрут</a></div>
      <div id="campus-hours" hidden><dl><dt>Пн – Пт</dt><dd>${place.hours[0]}</dd><dt>Сб</dt><dd>${place.hours[1] || "Выходной"}</dd><dt>Вс</dt><dd>Выходной</dd></dl>
      <a href="${place.source}" target="_blank" rel="noopener noreferrer">Расписание на сайте ВШЭ</a></div>
      <p class="campus-directions">${esc(place.directions)}</p>
      <button class="campus-confirm" data-action="pick-campus" data-id="${place.id}">Выбрать корпус</button></div>`;
    toggleCampusCard(false);
    setCampusList(false);
    campusMap.select(place);
    if (focus) $("#campus-detail h2").focus({ preventScroll: true });
  }
  function setCampusList(open) {
    $("#campus-list-panel").hidden = !open;
    $("#campus-card").hidden = open;
    const button = $(".campus-list-toggle");
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Вернуться к карте" : "Список корпусов");
    button.innerHTML = open ? icon("back", 19) : '<span class="list-glyph" aria-hidden="true"><i></i><i></i><i></i></span>';
    if (open) {
      renderCampusList();
      $("#campus-list-title").focus({ preventScroll: true });
    }
  }
  function openCampusPhoto(index) {
    const place = campusPreview;
    const opening = $("#campus-viewer").hidden;
    campusPhotoIndex = (index + place.photos.length) % place.photos.length;
    const caption = place.photos[campusPhotoIndex];
    $("#campus-large-photo").src = campusPhoto(place, campusPhotoIndex);
    $("#campus-large-photo").alt = caption;
    $("#campus-photo-caption").textContent = caption + " · " + (campusPhotoIndex + 1) + " из " + place.photos.length;
    const source = $("#campus-photo-credit");
    if (place.photoCredit) {
      source.removeAttribute("href");
      source.textContent = place.photoCredit;
    } else {
      const exterior = campusPhotoIndex === 0;
      source.href = exterior ? place.exteriorSource : place.source;
      source.textContent = exterior && place.id === "pokrov11" ? "Фото: Михаил Дмитриев / НИУ ВШЭ" : "Фото: НИУ ВШЭ";
    }
    $("#campus-viewer").hidden = false;
    $("#campus-scene").inert = true;
    $(".modal-close").setAttribute("aria-label", "Закрыть фотографию");
    if (opening) $(".modal-close").focus({ preventScroll: true });
  }
  function closeCampusPhoto() {
    $("#campus-viewer").hidden = true;
    $("#campus-scene").inert = false;
    $(".modal-close").setAttribute("aria-label", "Закрыть");
    $('.campus-gallery [data-index="' + campusPhotoIndex + '"]').focus({ preventScroll: true });
  }
  let campusTouch;
  dialog.addEventListener("touchstart", (event) => {
    const target = event.target.closest(".campus-handle, .campus-photo-stage");
    campusTouch = target && event.touches.length === 1
      ? { target, x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  dialog.addEventListener("touchcancel", () => { campusTouch = null; });
  dialog.addEventListener("touchend", (event) => {
    const start = campusTouch;
    campusTouch = null;
    if (!start || event.touches.length || !start.target.isConnected) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (start.target.matches(".campus-photo-stage") && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      event.preventDefault();
      openCampusPhoto(campusPhotoIndex + (dx < 0 ? 1 : -1));
    } else if (start.target.matches(".campus-handle") && Math.abs(dy) > 24 && Math.abs(dy) > Math.abs(dx)) {
      event.preventDefault();
      toggleCampusCard(dy > 0);
    }
  }, { passive: false });
  dialog.addEventListener("keydown", (event) => {
    if (panel !== "location" || $("#campus-viewer").hidden) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    openCampusPhoto(campusPhotoIndex + (event.key === "ArrowRight" ? 1 : -1));
  });
  function openCampus() {
    campusOrigin = panel === "cart" ? "cart" : "header";
    show("location", "Выберите корпус", `<div class="campus-picker">
      <div id="campus-scene">
        <div id="campus-map" role="region" aria-label="Карта корпусов ВШЭ"></div>
        <a class="map-attribution" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap</a>
        <button class="campus-list-toggle" data-action="campus-list" aria-controls="campus-list-panel"></button>
        <section id="campus-card" class="campus-panel" aria-label="Карточка корпуса">
          <button class="campus-handle" data-action="fold-campus" aria-controls="campus-detail"><span class="campus-grip"></span><strong class="campus-fold-title" aria-hidden="true"><span></span></strong></button>
          <div id="campus-detail"><div class="campus-detail-inner"></div></div>
        </section>
        <section id="campus-list-panel" class="campus-panel" aria-labelledby="campus-list-title" hidden>
          <h2 id="campus-list-title" tabindex="-1">Выберите корпус</h2>
          <div id="campus-results" class="campus-list"></div>
          ${lines().length ? "<p class='campus-basket-note'>У каждого корпуса своя корзина. Блюда сохранятся по прежнему адресу.</p>" : ""}
        </section>
      </div>
      <div id="campus-viewer" hidden aria-label="Просмотр фотографий">
        <div class="campus-photo-stage"><img id="campus-large-photo" alt=""></div>
        <div class="campus-viewer-nav"><button data-action="prev-photo" aria-label="Предыдущее фото">${icon("back", 19)}</button>
        <div><p id="campus-photo-caption" aria-live="polite"></p><a id="campus-photo-credit" target="_blank" rel="noopener noreferrer"></a></div>
        <button data-action="next-photo" aria-label="Следующее фото">${icon("back", 19)}</button></div>
      </div></div>`);
    campusMap = createCampusMap($("#campus-map"), $("#campus-card"), campuses, campusAssets, (place) => previewCampus(place, true));
    previewCampus(campus);
  }
  function returnToCampusOrigin() {
    if (campusOrigin === "cart") {
      renderCart();
      content.querySelector(".cart-address")?.focus({ preventScroll: true });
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
    renderOccupancy();
    refreshMenuDay();
    returnToCampusOrigin();
    if (changed && campusOrigin !== "cart")
      toast("Место получения · " + campus.title);
  }
  function allergenDetails(allergens) {
    if (!allergens.length) return '<p class="allergen-empty">Аллергены не заявлены</p>';
    const chips = allergens.map((name) => `<li>${esc(name)}</li>`).join("");
    return `<h3>Аллергены</h3><ul class="allergen-chips" role="list">${chips}</ul>`;
  }
  function renderDish() {
    const d = dish(selectedId);
    const macros = [
      ["Белки", d.nutrition.protein],
      ["Жиры", d.nutrition.fat],
      ["Углеводы", d.nutrition.carbs],
    ];
    show(
      "dish",
      d.name,
      `<article class="dish-detail" data-id="${esc(d.id)}">
        ${photos[d.id] ? `<div class="detail-photo-frame food-photo"><img class="detail-photo" src="${esc(picture(d.id))}" alt="${esc(d.name)}"></div>` : ""}
      <div class="sheet-pad">
      <h2 tabindex="-1">${esc(d.name)}</h2>
      <p class="dish-meta-line">${icon(d.category, 16)} ${esc(labels[d.category])} · ${portion(d)}</p>
      <h3>Состав</h3><p class="body-copy">${esc(d.ingredients)}.</p><h3>БЖУ на порцию</h3>
      <div class="nutrients">${macros.map(([k, v]) => `<div><span>${k}</span><b>${formatNutrient(v)} г</b></div>`).join("")}</div>
      ${allergenDetails(d.allergens)}
      ${d.allergens.length ? '<p class="quiet">При аллергии уточните состав у сотрудников столовой.</p>' : ""}
      </div>
      <footer class="detail-footer"><div class="detail-buy">${dishPurchase(d, true)}</div></footer></article>`,
    );
  }
  const portion = (d) => esc(d.weight) + " " + esc(d.unit);
  const shortSetName = (s) => s.name.replace(/^Комплекс\s*|[«»]/g, "");
  const courseList = new Intl.ListFormat("ru", { type: "conjunction" });
  function setCard(s) {
    const courses = s.groups.map((group, index) => index ? group.name.toLowerCase() : group.name);
    return `<button type="button" class="set-card" data-action="set" data-id="${esc(s.id)}" aria-haspopup="dialog">
      <span class="set-cover">
        <span class="set-heading"><span class="set-label">Комплекс</span><strong class="set-title">${esc(shortSetName(s))}</strong></span>
        <img class="set-photo" src="${esc(setPicture(s.id))}" alt="">
      </span>
      <span class="set-description">${esc(courseList.format(courses))}</span>
      <span class="set-footer"><b class="set-price">${s.price}&nbsp;₽</b><span class="set-action">Собрать обед</span></span>
    </button>`;
  }
  function nutrition(d) {
    return `<p>${esc(d.ingredients)}.</p><p>На порцию · Белки ${formatNutrient(d.nutrition.protein)} г · Жиры ${formatNutrient(d.nutrition.fat)} г · Углеводы ${formatNutrient(d.nutrition.carbs)} г</p>${allergenDetails(d.allergens)}`;
  }
  let editingKey = null,
    groupIndex = null,
    trayScroll = 0,
    trayOffset = 0;
  function openSet(id, original) {
    editingKey = original ? lineKey(original) : null;
    selectedId = id;
    choices = original ? [...original.choices] : meal(id).groups.map((g) => g.options[0]);
    trayScroll = 0;
    trayOffset = 0;
    renderTray();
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
    const cards = set.groups.map((group, i) => {
      const item = items[i], action = group.options.length > 1 ? "Заменить" : "Состав";
      return `<button class="mix-card" data-action="group" data-group="${i}" aria-label="${action}. ${esc(group.name)} — ${esc(item.name)}, ${portion(item)}">
        <span class="mix-thumb food-photo" data-id="${esc(item.id)}"><img src="${esc(picture(item.id))}" alt=""></span>
        <span class="mix-card-body">
          <span class="mix-portion">${portion(item)}</span><strong>${esc(item.name)}</strong>
          <span class="mix-replace">${action}</span>
        </span></button>`;
    }).join("");
    const verb = original ? "Сохранить изменения" : "Добавить в корзину";
    return `<div class="builder-layout mix-layout">
      <div class="mix-stage">
        <p class="tray-caption">Обед из ${dishCount(items.length)}</p>
        <div class="mix-nutrition" role="group" aria-label="Пищевая ценность комплекса на одну порцию">${trayNutrition()}</div>
        <div class="mix-photo" data-set="${esc(set.id)}" aria-hidden="true"></div>
      </div>
      <div class="mix-carousel"><div class="tray-grid mix-rail" aria-label="Блюда комплекса">${cards}</div>
        <div class="mix-arrows"><button data-action="mix-prev" aria-label="Предыдущее блюдо">${icon("back", 14)}</button><button data-action="mix-next" aria-label="Следующее блюдо">${icon("back", 14)}</button></div>
      </div>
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
    const rail = content.querySelector(".mix-rail");
    if (rail) {
      rail.scrollTop = trayScroll;
      rail.scrollLeft = trayOffset;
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
    const trayRail = content.querySelector(".mix-rail");
    trayScroll = trayRail.scrollTop;
    trayOffset = trayRail.scrollLeft;
    groupIndex = i;
    if (group.options.length === 1) {
      const d = dish(choices[i]);
      showTrayDetail(group.name,
        `<article class="option-preview" data-id="${esc(d.id)}"><div class="option-photo food-photo"><img src="${esc(picture(d.id))}" alt=""></div><div><span>${portion(d)}</span><h3>${esc(d.name)}</h3></div></article>
        <details class="option-facts" open><summary>Состав и БЖУ</summary>${nutrition(d)}</details>`);
      return;
    }
    const options = group.options.map((id) => {
      const d = dish(id);
      const thumbnail = photos[id] ? `<img src="${esc(picture(id))}" alt="">` : `<span>${esc(d.name)}</span>`;
      return `<button class="replacement-choice" data-action="preview-option" data-id="${esc(id)}" aria-pressed="false"
        aria-label="${esc(d.name)}, ${portion(d)}" title="${esc(d.name)}">${thumbnail}</button>`;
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
      ?.focus();
  }
  function cartPortions(items) {
    const count = items.reduce((n, item) => n + item.qty, 0);
    const forms = { one: "порция", few: "порции" };
    return count + " " + (forms[plurals.select(count)] || "порций");
  }
  function cartRow(line) {
    const key = lineKey(line), set = meal(line.id);
    const photo = set ? setPicture(set.id) : picture(line.id);
    const meta = set
      ? `<button class="cart-edit" data-action="edit-set" data-key="${keyAttr(key)}" aria-label="Состав и замены. ${esc(line.name)}">${icon("edit", 14)} Состав и замены</button>`
      : `<small>${esc(line.details)}</small>`;
    return `<li class="cart-item" data-line="${keyAttr(key)}">
      <img class="cart-thumb" src="${esc(photo)}" alt="">
      <div class="cart-item-body"><strong>${esc(line.name)}</strong>${meta}
        <div class="cart-item-buy"><b>${numberLabel(line.price * line.qty)} ₽</b>${stepper(key, line.name, line.qty)}</div>
      </div></li>`;
  }
  function cartPickup() {
    const slot = slotForDay();
    const options = slots.map((time) =>
      `<button type="button" role="option" tabindex="-1" aria-selected="${time === slot}" value="${time}">${time}${icon("check", 15)}</button>`
    ).join("");
    return `<section class="cart-pickup" aria-label="Самовывоз">
      <button class="cart-address" data-action="location" aria-haspopup="dialog" aria-label="Изменить место получения. ${esc(campus.address)}">
        <img src="${esc(campusPhoto(campus, 0))}" alt="">
        <span class="cart-place-copy"><small>${icon("pin", 15)} Самовывоз</small><strong>${esc(campus.address)}</strong></span>
        <span class="cart-place-next">${icon("back", 14)}</span>
      </button>
      <div class="cart-schedule"><div class="cart-date">${icon("calendar", 20)}<span><small>${esc(day.weekday)}</small><b>${dateText(day.date)}</b></span></div>
        <div class="cart-slot"><label id="cart-time-label" for="slot">Время <span aria-hidden="true">*</span></label>
          <button type="button" id="slot" popovertarget="cart-times" aria-haspopup="listbox" aria-expanded="false" aria-controls="cart-times" aria-labelledby="cart-time-label cart-time-value">
            <span id="cart-time-value">${slot || "Выбрать"}</span>${icon("down", 13)}
          </button>
          <div id="cart-times" class="cart-times" popover="auto" role="listbox" aria-required="true" aria-labelledby="cart-time-label">${options}</div>
        </div>
      </div></section>`;
  }
  function bindCartTimes() {
    const trigger = $("#slot"), list = $("#cart-times");
    const selected = () => list.querySelector('[aria-selected="true"]');
    function placeList() {
      const rect = trigger.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 12;
      const above = rect.top - 12;
      const maxHeight = 232;
      const opensUp = below < maxHeight && above > below;
      list.style.right = (document.documentElement.clientWidth - rect.right) + "px";
      list.style.top = opensUp ? "auto" : (rect.bottom + 4) + "px";
      list.style.bottom = opensUp ? (window.innerHeight - rect.top + 4) + "px" : "auto";
      list.style.maxHeight = Math.min(maxHeight, opensUp ? above : below) + "px";
    }
    list.addEventListener("beforetoggle", (event) => {
      const open = event.newState === "open";
      trigger.setAttribute("aria-expanded", String(open));
      if (open) {
        placeList();
        window.addEventListener("resize", placeList);
      } else {
        window.removeEventListener("resize", placeList);
      }
    });
    list.addEventListener("toggle", (event) => {
      if (event.newState !== "open") return;
      const option = selected() || list.firstElementChild;
      option.focus({ preventScroll: true });
      option.scrollIntoView({ block: "nearest" });
    });
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        list.showPopover();
      }
    });
    list.addEventListener("keydown", (event) => {
      const option = event.target;
      const next = {
        ArrowDown: option.nextElementSibling || option,
        ArrowUp: option.previousElementSibling || option,
        Home: list.firstElementChild,
        End: list.lastElementChild,
      }[event.key];
      if (next) {
        event.preventDefault();
        next.focus();
      } else if (event.key === "Tab") {
        list.hidePopover();
        trigger.focus({ preventScroll: true });
      }
    });
    list.addEventListener("click", (event) => {
      const option = event.target.closest('[role="option"]');
      if (!option || busy) return;
      selected()?.setAttribute("aria-selected", "false");
      const error = $("#checkout-error");
      if (error && option.value !== slotForDay()) error.hidden = true;
      saveSlot(option.value);
      option.setAttribute("aria-selected", "true");
      $("#cart-time-value").textContent = option.value;
      const submit = $('[data-action="submit"]');
      if (submit) submit.disabled = false;
      list.hidePopover();
      trigger.focus({ preventScroll: true });
    });
  }
  dialog.addEventListener("scroll", (event) => {
    if (panel === "cart" && (event.target === dialog || event.target.matches(".cart-scroll")))
      $("#cart-times:popover-open")?.hidePopover();
  }, true);
  function cartNote() {
    const menuNote = day.sourceDate ? "Меню кафетерия на Шаболовке за " + dateText(day.sourceDate) + "."
      : day.specialId ? "Меню на этот день примерное." : campus.id !== defaultCampus.id ? "Меню и цены взяты из учебного меню Мясницкой, 20." : "";
    return `<details class="cart-note"><summary>${icon("info", 16)} Учебный заказ без оплаты ${icon("down", 12)}</summary>
      <p>${orders.local ? "Заказ сохранится в этом браузере." : "Заказ появится на учебной кухне."} Время выдачи демонстрационное. ${menuNote}</p></details>`;
  }
  function renderCart() {
    const items = details();
    const body = items.length
      ? `<section aria-labelledby="cart-list-title"><div class="cart-list-head"><h3 id="cart-list-title">Ваш заказ</h3><span id="cart-count">${cartPortions(items)}</span></div>
          <ul class="cart-list" role="list">${items.map(cartRow).join("")}</ul></section>${cartNote()}`
      : `<div class="cart-empty"><span>${icon("bag", 30)}</span><h3>Корзина пока пуста</h3><p>Выберите блюда на ${dateText(day.date)}.</p></div>`;
    const checkout = items.length
      ? `<div class="cart-total"><span>Итого</span><b aria-live="polite" aria-atomic="true" id="cart-total">${numberLabel(sum(items))} ₽</b></div>
          <p class="error" role="alert" id="checkout-error" hidden></p>
          <button class="primary" data-action="submit" ${slotForDay() ? "" : "disabled"}>Оформить заказ</button>`
      : `<button class="primary" data-action="menu">Выбрать блюда</button>`;
    show("cart", "Корзина", `<header class="cart-header"><h2>Корзина</h2></header>
      <div class="cart-scroll">${cartPickup()}${body}</div><footer class="cart-footer">${checkout}</footer>`);
    bindCartTimes();
  }
  function updateCartRow(key) {
    const items = details();
    if (!items.length) return renderCart();
    const row = content.querySelector('.cart-item[data-line="' + CSS.escape(key) + '"]');
    const item = items.find((line) => lineKey(line) === key);
    if (item) row.outerHTML = cartRow(item);
    else row.remove();
    $("#cart-count").textContent = cartPortions(items);
    $("#cart-total").textContent = numberLabel(sum(items)) + " ₽";
  }
  const pickupHints = {
    received: "Кухня получила ваш учебный заказ.",
    preparing: "Обед готовится. Здесь появится отметка о готовности.",
    ready: "Заберите заказ из указанной ячейки.",
    collected: "Заказ выдан.",
  };
  function openReceipt(order) {
    renderReceipt(order);
    loadHistory();
  }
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
      pad(`<article class="order-ticket"><p class="ticket-label">${icon("history", 15)} Учебный заказ</p><h2>Заказ № ${orderNumber(order)}</h2>
      <div class="ticket-pickup"><div><span>Получение</span><b>${esc(order.slot)}</b></div><div><span>${dateText(order.date, true)}</span><b>${esc(place.address)}</b></div></div><p class="ticket-directions">${icon("pin", 14)} ${esc(place.directions)}</p>
      ${cellLabel(order) ? `<p class="ticket-cell"><strong>${esc(cellLabel(order))}</strong></p>` : ""}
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
          `<p class="body-copy">Из заказа № ${orderNumber(receipt)} в корзину на ${dateText(day.date)}. Корпус — ${esc(campus.address)}.</p>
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
    const slot = slotForDay();
    if (busy || !slot || !lines().length) return;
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
      if (result.error) {
        error.textContent = result.error;
        error.hidden = false;
        return;
      }
      carts[day.date] = [];
      saveSlot("");
      write(campusKey("carts"), carts);
      pending = null;
      write(campusKey(orders.local ? "pending-local" : "pending"), null);
      renderMenu();
      renderReceipt(result);
      scheduleOrderRefresh([result]);
    } catch {
      error.textContent = orders.local
        ? "Браузер не смог сохранить заказ. Разрешите локальное хранилище и повторите попытку."
        : "Не удалось подтвердить заказ. Проверьте соединение и повторите попытку.";
      error.hidden = false;
    } finally {
      busy = false;
      if (panel === "cart") {
        button.disabled = false;
        button.textContent = "Оформить заказ";
        $("#slot").disabled = false;
      }
    }
  }
  function renderCatalog() {
    const allCategories = catalogCategory === "today";
    const title = allCategories ? "Все блюда" : categoryNames[catalogCategory];
    const items = Array.from(catalog.values())
      .filter((d) => allCategories || d.category === catalogCategory)
      .sort(compareDishes);
    show("catalog", title, pad(`<h2>${esc(title)}</h2><div class="cards">${items.map(card).join("")}</div>`));
  }
  function renderFavorites() {
    const items = Array.from(favorites, dish).filter(Boolean).reverse();
    const feed = items.length
      ? `<div class="cards">${items.map(card).join("")}</div>`
      : `<div class="empty"><span>${icon("heart", 24)}</span><h3>Пока нет избранных блюд</h3><p>Нажмите на сердечко в меню, чтобы сохранить блюдо.</p><button class="primary" data-action="menu">В меню</button></div>`;
    show("favorites", "Избранное", pad("<h2>Избранное</h2>" + feed));
  }
  let history = [];
  let orderRefreshTimer;
  function scheduleOrderRefresh(list) {
    clearTimeout(orderRefreshTimer);
    let delay = Infinity;
    for (const order of list) {
      if (Number.isFinite(order.nextChangeIn)) delay = Math.min(delay, order.nextChangeIn);
    }
    if (Number.isFinite(delay)) orderRefreshTimer = setTimeout(refresh, delay);
  }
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
      scheduleOrderRefresh(list);
      const unchanged =
        !open && list.length === history.length && list.every((order, i) =>
          order.number === history[i].number && order.status === history[i].status && order.pickupCell === history[i].pickupCell);
      history = list;
      if (panel === "receipt") {
        const fresh = list.find((o) => o.number === receipt.number);
        if (fresh && (fresh.status !== receipt.status || fresh.pickupCell !== receipt.pickupCell)) renderReceipt(fresh);
        return;
      }
      if (
        panel !== "history" ||
        (unchanged && content.querySelector(".history-list,.empty"))
      )
        return;
      const listHtml = list.length
        ? `<div class="history-list">${list.map((o) => `<button data-action="receipt" data-id="${o.number}"><span><b>Заказ № ${orderNumber(o)}</b><small>${dateText(o.date)} · ${esc(o.slot)}</small><small>${esc(orderCampus(o).address)}</small></span><span><b>${o.total} ₽</b><small>${esc(statusNames[o.status])}</small>${cellLabel(o) ? `<small>${esc(cellLabel(o))}</small>` : ""}</span></button>`).join("")}</div>`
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
      scheduleOrderRefresh(list);
      $(".kitchen-filter").hidden = false;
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
                  `<article><p class="kitchen-campus-name">${icon("pin", 14)} ${esc(orderCampus(o).address)}</p><h2>№ ${orderNumber(o)} · ${esc(o.slot)}</h2><small>${dateText(o.date)} · ${esc(statusNames[o.status])}</small>${cellLabel(o) ? `<p><strong>${esc(cellLabel(o))}</strong></p>` : ""}<ul>${o.lines.map((l) => `<li>${esc(l.name)} × ${l.qty}<br><small>${esc(l.details)}</small></li>`).join("")}</ul>${o.status === "ready" ? `<button class="primary" data-action="advance" data-number="${o.number}" data-status="ready">Выдать заказ</button>` : ""}</article>`,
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
  let highlightsInitialized = false;
  const menuButton = $(".mobile-nav [data-action=menu]");
  const chefRoot = $("#chef");
  const isChef = () => location.hash === "#chef" || location.hash.startsWith("#chef/");
  let menuPresses = 0;
  let chefDemo;
  function route() {
    if (dialog.open) dialog.close();
    editingKey = null;
    menuPresses = 0;
    const leavingChef = !chefRoot.hidden;
    const chef = isChef();
    const kitchen = isKitchen();
    chefRoot.hidden = !chef;
    $("#kitchen").hidden = !kitchen;
    $("#customer").hidden = kitchen || chef;
    if (kitchen) {
      refreshKitchen();
      window.scrollTo(0, 0);
    } else {
      ++kitchenRevision;
      kitchenKey = "";
      if (chef) {
        chefDemo ??= createChefDemo(chefRoot, { icon, toast, plurals });
        chefDemo.show(location.hash);
        window.scrollTo(0, 0);
        return;
      }
      if (!highlightsInitialized) {
        renderMenuDates();
        initHighlights();
        highlightsInitialized = true;
      }
      renderOccupancy();
      renderMenu();
      if (leavingChef) {
        menuButton.focus({ preventScroll: true });
        $("#menu").scrollIntoView();
      }
    }
  }
  function openMenu() {
    close();
    const changed = category !== "today" || Boolean(search.value);
    category = "today";
    search.value = "";
    renderMenu(changed);
    categories.scrollLeft = 0;
    $("#menu").scrollIntoView({ behavior: scrollBehavior() });
  }
  // Trackpad pinches arrive as gesture events in Safari and Ctrl+wheel elsewhere.
  for (const type of ["gesturestart", "gesturechange"]) {
    document.addEventListener(type, (event) => event.preventDefault(), { passive: false });
  }
  document.addEventListener("wheel", (event) => {
    if (event.ctrlKey) event.preventDefault();
  }, { passive: false });
  function initHighlightLoop(highlights, slides, pager) {
    const count = slides.length;
    const deck = highlights.closest(".feature-deck");
    // The two end copies let native scrolling cross either boundary in one swipe.
    function edgeCopy(slide) {
      const copy = slide.cloneNode(true);
      copy.inert = true;
      copy.setAttribute("aria-hidden", "true");
      copy.removeAttribute("aria-labelledby");
      for (const el of copy.querySelectorAll("[id]")) el.removeAttribute("id");
      return copy;
    }
    highlights.prepend(edgeCopy(slides[count - 1]));
    highlights.append(edgeCopy(slides[0]));

    const slideWidth = () => highlights.getBoundingClientRect().width;
    const slot = () => Math.round(highlights.scrollLeft / slideWidth());
    function scrollToSlot(index, behavior = scrollBehavior()) {
      highlights.scrollTo({ left: index * slideWidth(), behavior });
    }
    let activeIndex = -1;
    let progress;
    let inView = false;
    let touching = false;
    function updatePlayback() {
      if (!progress) return;
      if (!inView || document.hidden || touching || dialog.open || deck.querySelector(":focus-visible")) {
        progress.pause();
      } else if (progress.playState === "paused") {
        progress.play();
      }
    }
    function restartRotation() {
      if (!progress) return;
      progress.currentTime = 0;
      updatePlayback();
    }
    function syncHighlight() {
      const width = highlights.clientWidth;
      if (!width) return;
      const position = slot();
      const active = (position - 1 + count) % count;
      if (active !== activeIndex) {
        activeIndex = active;
        setFeatureTopColor(slides[active]);
        pager.forEach((button, index) => button.setAttribute("aria-pressed", String(index === active)));
        progress?.cancel();
        progress = pager[active].querySelector(".highlight-track").animate(
          [{ width: "50%" }, { width: "100%" }],
          { duration: 5000, easing: "linear", fill: "forwards" },
        );
        progress.onfinish = () => scrollToSlot(slot() + 1);
        updatePlayback();
      }
      if (highlights.scrollLeft <= 1 || highlights.scrollLeft >= highlights.scrollWidth - width - 1) {
        scrollToSlot(active + 1, "instant");
      }
    }
    scrollToSlot(1, "instant");
    syncHighlight();
    highlights.addEventListener("scroll", syncHighlight, { passive: true });

    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }).observe(highlights);
    document.addEventListener("visibilitychange", updatePlayback);
    deck.addEventListener("focusin", updatePlayback);
    deck.addEventListener("focusout", () => queueMicrotask(updatePlayback));
    new MutationObserver(updatePlayback).observe(dialog, { attributes: true, attributeFilter: ["open"] });
    for (const type of ["touchstart", "touchend", "touchcancel"]) {
      highlights.addEventListener(type, (event) => {
        touching = event.touches.length > 0;
        if (touching) updatePlayback();
        else restartRotation();
      }, { passive: true });
    }
    highlights.addEventListener("wheel", restartRotation, { passive: true });
    pager.forEach((button, index) => button.addEventListener("click", () => {
      const current = slot();
      let target = index + 1;
      if (current === count && target === 1) target = count + 1;
      else if (current === 1 && target === count) target = 0;
      restartRotation();
      scrollToSlot(target);
    }));
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-action]");
    if (b !== menuButton || busy) menuPresses = 0;
    if (!b || busy) return;
    const a = b.dataset.action,
      id = b.dataset.id;
    switch (a) {
      case "menu":
        if (b === menuButton && ++menuPresses === 7) {
          location.hash = "chef";
          break;
        }
        openMenu();
        break;
      case "all-dishes":
        catalogCategory = id ?? category;
        renderCatalog();
        break;
      case "favorites":
        renderFavorites();
        break;
      case "category": {
        if (category === id) break;
        const menuWasScrolled = $("#results").getBoundingClientRect().top < categories.getBoundingClientRect().bottom - 1;
        category = id;
        if (category === "sets") search.value = "";
        renderMenu(true);
        b.focus({ preventScroll: true });
        if (menuWasScrolled) $("#menu").scrollIntoView({ behavior: scrollBehavior() });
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
        const saved = favorites.has(id);
        for (const button of document.querySelectorAll('[data-action="favorite"][data-id="' + CSS.escape(id) + '"]')) {
          button.classList.toggle("saved", saved);
          button.setAttribute("aria-pressed", String(saved));
          button.setAttribute("aria-label", (saved ? "Убрать из избранного: " : "В избранное: ") + dish(id).name);
        }
        if (panel === "favorites") {
          const item = b.closest(".dish-card");
          const neighbor = item.nextElementSibling || item.previousElementSibling;
          if (neighbor) {
            item.remove();
            neighbor.querySelector(".heart-button").focus({ preventScroll: true });
          } else {
            renderFavorites();
            content.querySelector('[data-action="menu"]').focus({ preventScroll: true });
          }
        }
        break;
      }
      case "location":
        openCampus();
        break;
      case "campus-list":
        setCampusList($("#campus-list-panel").hidden);
        break;
      case "preview-campus":
        previewCampus(findCampus(id), true);
        break;
      case "fold-campus":
        toggleCampusCard(!$("#campus-card").classList.contains("folded"));
        break;
      case "campus-hours": {
        const hours = $("#campus-hours");
        hours.hidden = !hours.hidden;
        b.setAttribute("aria-expanded", String(!hours.hidden));
        break;
      }
      case "campus-photo":
        openCampusPhoto(Number(b.dataset.index));
        break;
      case "prev-photo":
      case "next-photo":
        openCampusPhoto(campusPhotoIndex + (a === "next-photo" ? 1 : -1));
        break;
      case "pick-campus":
        selectCampus(id);
        break;
      case "dish":
        dishOrigin = panel === "favorites" || panel === "catalog"
          ? { panel, scrollTop: dialog.scrollTop }
          : null;
        selectedId = id;
        renderDish();
        if (dishOrigin) content.querySelector("h2").focus({ preventScroll: true });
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
        const row = b.closest(".cart-item");
        const neighbor = row?.nextElementSibling || row?.previousElementSibling;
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
          scope.querySelector(".stepper button" + item + ":not(:disabled)") ||
          scope.querySelector(item + ":not(:disabled)") ||
          neighbor?.querySelector('[data-action="minus"]') ||
          scope.querySelector('.cart-footer [data-action="menu"]') ||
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
        openReceipt(receipt);
        break;
      case "submit":
        await checkout();
        break;
      case "history":
        await loadHistory(true);
        break;
      case "receipt": {
        const o = history.find((o) => o.number === Number(id));
        if (o) openReceipt(o);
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
  search.addEventListener("input", () => {
    if (category === "sets") category = "today";
    renderMenu();
  });
  kitchenFilter.addEventListener("change", refreshKitchen);
  document.addEventListener("submit", (e) => {
    if (e.target.id === "kitchen-login") {
      e.preventDefault();
      kitchenKey = new FormData(e.target).get("key");
      refreshKitchen();
    }
  });
  window.addEventListener("hashchange", route);
  function refresh() {
    if (document.hidden) {
      menuPresses = 0;
      return;
    }
    if (isChef()) return;
    if (isKitchen()) {
      if (kitchenKey || orders.local) refreshKitchen();
    } else {
      renderOccupancy();
      if (panel === "history" || panel === "receipt") loadHistory();
    }
  }
  setInterval(refresh, 10000);
  document.addEventListener("visibilitychange", refresh);
  route();
})();
