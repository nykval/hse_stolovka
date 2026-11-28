"use strict";

function createChefDemo(root, { icon, plurals, toast }) {
  const dishes = [
    { id: "cutlet", name: "Куриная котлета", photo: "kotleta-kurinaya-gnezdyshko", available: 24, quantity: 20, time: "12:15" },
    { id: "borscht", name: "Борщ", photo: "borscht", available: 4, quantity: 30, time: "12:10" },
    { id: "rice", name: "Рис", photo: "ris-otvarnoy", available: 35, quantity: 15, time: "12:20" },
  ];
  const orders = [
    { id: 104, time: "12:10", items: ["Борщ", "Котлета"], cell: 11, initial: "waiting" },
    { id: 105, time: "12:15", items: ["Паста", "Чай"], cell: 14, initial: "waiting" },
    { id: 102, time: "12:05", items: ["Суп", "Салат"], cell: 8, initial: "assembling" },
    { id: 103, time: "12:10", items: ["Котлета", "Рис"], cell: 9, initial: "assembling" },
    { id: 100, time: "12:00", items: ["Паста", "Сок"], cell: 3, initial: "ready" },
    { id: 101, time: "12:05", items: ["Борщ", "Чай"], cell: 6, initial: "ready" },
  ];
  const columns = { waiting: "Ожидают сборки", assembling: "Собираются", ready: "Готовы" };
  const storageKey = "peremena-chef-demo-v1";
  const photos = new URL("./assets/food/", document.querySelector('link[rel="icon"]').href);
  const view = root.querySelector("#chef-view");
  const cellNumber = (n) => String(n).padStart(2, "0");
  const stages = ["waiting", "assembling", "ready", "issued"];
  let state = load();
  let section = "batches";
  let selected = null;

  function load() {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(storageKey));
    } catch { /* Demo also works when browser storage is unavailable. */ }
    return restore(saved);
  }

  function restore(saved) {
    const batches = {};
    for (const dish of dishes) {
      const batch = saved?.batches?.[dish.id];
      const valid = Number.isSafeInteger(batch?.quantity) && batch.quantity > 0 && batch.quantity <= Number.MAX_SAFE_INTEGER - dish.available;
      batches[dish.id] = { quantity: valid ? batch.quantity : dish.quantity, done: valid && batch.done === true };
    }
    const tickets = {};
    for (const order of orders) {
      const ticket = saved?.tickets?.[order.id];
      tickets[order.id] = {
        stage: stages.includes(ticket?.stage) ? ticket.stage : order.initial,
        checked: order.items.map((_, i) => ticket?.checked?.[i] === true),
      };
    }
    return { batches, tickets };
  }

  function save() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state));
    } catch { /* Keep the current session in memory. */ }
  }

  function portions(n) {
    return n + " " + ({ one: "свободная порция", few: "свободные порции" }[plurals.select(n)] || "свободных порций");
  }

  function heading(title, subtitle) {
    return `<header class="chef-heading"><div><h1 tabindex="-1">${title}</h1><p>${subtitle}</p></div><span class="chef-role">${icon("utensils", 16)}Кухня</span></header>`;
  }

  function batches() {
    return heading("Kitchen Dashboard", "Рабочее место повара · Партии блюд") +
      '<div class="chef-batches">' + dishes.map((dish) => {
        const { quantity, done } = state.batches[dish.id];
        const stock = dish.available + (done ? quantity : 0);
        return `<article class="chef-batch" data-dish="${dish.id}">
          <img class="chef-photo" src="${new URL(dish.photo + ".webp", photos).href}" alt="">
          <div class="chef-batch-info"><h2>${dish.name}</h2><p class="chef-time">${icon("clock", 17)}${done ? "Готовая партия на" : "Следующая партия:"} <b>${dish.time}</b></p>
            <span class="chef-stock${stock < 5 ? " low" : ""}"><i></i>${portions(stock)}</span></div>
          <div class="chef-batch-controls"><div class="chef-quantity"><span>Количество порций</span><div class="chef-stepper" role="group" aria-label="Количество порций: ${dish.name}">
            <button type="button" data-chef="less" aria-label="Уменьшить количество: ${dish.name}" ${done || quantity === 1 ? "disabled" : ""}>${icon("minus", 14)}</button>
            <output aria-live="polite">${quantity}</output>
            <button type="button" data-chef="more" aria-label="Увеличить количество: ${dish.name}" ${done || quantity >= Number.MAX_SAFE_INTEGER - dish.available ? "disabled" : ""}>${icon("plus", 14)}</button>
          </div></div>
          <button type="button" class="chef-primary" data-chef="confirm" ${done ? "disabled" : ""}>${done ? icon("check", 16) + "Партия готова" : "Подтвердить готовность партии"}</button></div>
        </article>`;
      }).join("") + "</div>";
  }

  function itemNames(order) {
    return order.items.map((item, i) => i === 0 ? item : item.toLocaleLowerCase("ru")).join(", ");
  }

  function queue() {
    return heading("Очередь заказов", "Сборка и выдача обедов") + '<div class="chef-board">' +
      Object.entries(columns).map(([stage, label]) => {
        const list = orders.filter((o) => state.tickets[o.id].stage === stage);
        const cards = list.map((o) => {
          const link = stage === "ready" ? "#chef/cells/" + o.cell : "#chef/orders/" + o.id;
          const action = stage === "ready" ? "Ячейка " + cellNumber(o.cell) : stage === "waiting" ? "К сборке" : "Открыть сборку";
          return `<a class="chef-ticket" href="${link}"><div class="chef-card-top"><strong>№${o.id}</strong><span class="chef-time">${icon("clock", 15)}${o.time}</span></div><p>${itemNames(o)}</p><span class="chef-ticket-action">${action}</span></a>`;
        }).join("");
        return `<section class="chef-column ${stage}"><header><h2>${label}</h2><b>${list.length}</b></header>${cards || '<p class="chef-empty">Нет заказов</p>'}</section>`;
      }).join("") + "</div>";
  }

  function orderDetails(order) {
    const { stage, checked } = state.tickets[order.id];
    const active = stage === "assembling";
    const line = order.items.map((item, i) =>
      `<label class="chef-line"><input type="checkbox" data-line="${i}" ${checked[i] || stage === "ready" || stage === "issued" ? "checked" : ""} ${active ? "" : "disabled"}><span>${item}</span><small>1 порция</small></label>`).join("");
    let action = "";
    if (stage === "waiting") action = '<button class="chef-primary" data-chef="start">Начать сборку</button>';
    if (active) action = `<button class="chef-primary" data-chef="finish" ${checked.every(Boolean) ? "" : "disabled"}>Завершить сборку</button>`;
    if (stage === "ready") action = `<a class="chef-primary" href="#chef/cells/${order.cell}">Перейти к выдаче</a>`;
    const status = { waiting: "Ожидает сборки", assembling: "Собирается", ready: "Готов к выдаче", issued: "Выдан" }[stage];
    return '<a class="chef-back" href="#chef/orders">' + icon("back", 14) + 'Очередь заказов</a>' +
      heading("Заказ №" + order.id, status + " · Время выдачи " + order.time) +
      `<section class="chef-panel chef-detail"><h2>Состав заказа</h2>${line}${action}</section>`;
  }

  function cells() {
    const occupied = new Map(orders.filter((o) => state.tickets[o.id].stage === "ready").map((o) => [o.cell, o]));
    const grid = Array.from({ length: 24 }, (_, i) => {
      const n = i + 1, o = occupied.get(n);
      const label = "Ячейка " + cellNumber(n) + (o ? ", заказ №" + o.id : ", свободна");
      return `<a class="chef-cell${o ? " occupied" : ""}" href="#chef/cells/${n}" aria-label="${label}" ${selected === n ? 'aria-current="true"' : ""}><b>${cellNumber(n)}</b><small>${o ? "№" + o.id : ""}</small></a>`;
    }).join("");
    const order = occupied.get(selected);
    let detail = '<h2>Выберите ячейку</h2><p>Нажмите на ячейку, чтобы посмотреть её состояние.</p>';
    if (selected) {
      detail = "<h2>Ячейка " + cellNumber(selected) + "</h2>" + (order
        ? `<h3>Заказ №${order.id}</h3><p>${itemNames(order)}</p><p class="chef-time">${icon("clock", 16)}Время выдачи <b>${order.time}</b></p><button class="chef-primary" data-chef="issue">Выдать заказ</button>`
        : "<p>Свободна</p>");
    }
    return heading("Ячейки выдачи", "Занято " + occupied.size + " из 24") +
      `<div class="chef-lockers"><div class="chef-panel"><h2>Схема ячеек</h2><div class="chef-cell-grid">${grid}</div></div><section class="chef-panel chef-cell-detail">${detail}</section></div>`;
  }

  function render() {
    if (section === "orders") {
      const order = orders.find((o) => o.id === selected);
      view.innerHTML = order ? orderDetails(order) : queue();
    } else if (section === "cells") {
      view.innerHTML = cells();
    } else {
      view.innerHTML = batches();
    }
  }

  function show(hash) {
    const [, page, id] = hash.split("/");
    section = ["orders", "cells"].includes(page) ? page : "batches";
    selected = Number(id) || null;
    if (section === "cells" && !(Number.isInteger(selected) && selected >= 1 && selected <= 24)) selected = null;
    const navHash = section === "batches" ? "#chef" : "#chef/" + section;
    for (const link of root.querySelectorAll(".chef-nav a")) {
      if (link.hash === navHash) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    render();
    view.querySelector("h1").focus({ preventScroll: true });
  }

  root.addEventListener("change", (event) => {
    const input = event.target.closest("[data-line]");
    if (!input) return;
    const ticket = state.tickets[selected];
    if (ticket?.stage !== "assembling") return;
    ticket.checked[Number(input.dataset.line)] = input.checked;
    view.querySelector('[data-chef="finish"]').disabled = !ticket.checked.every(Boolean);
    save();
  });

  root.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-chef]");
    if (!button || button.disabled) return;
    const action = button.dataset.chef;
    if (action === "reset") {
      state = restore();
      toast("Демонстрация сброшена");
    } else if (section === "batches") {
      const card = button.closest("[data-dish]");
      const batch = state.batches[card.dataset.dish];
      if (batch.done) return;
      if (action === "confirm") {
        batch.done = true;
        toast("Партия готова. Остаток обновлён");
      } else {
        batch.quantity += action === "more" ? 1 : -1;
      }
      save();
      render();
      const next = view.querySelector(`[data-dish="${card.dataset.dish}"] [data-chef="${action}"]`);
      if (!next.disabled) next.focus({ preventScroll: true });
      else if (action === "confirm") {
        const heading = next.closest("article").querySelector("h2");
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      } else next.closest(".chef-stepper").querySelector("button:enabled")?.focus({ preventScroll: true });
      return;
    } else if (action === "issue") {
      const order = orders.find((o) => o.cell === selected && state.tickets[o.id].stage === "ready");
      if (!order) return;
      state.tickets[order.id].stage = "issued";
      toast("Заказ №" + order.id + " выдан");
    } else {
      const order = orders.find((o) => o.id === selected);
      if (!order) return;
      const ticket = state.tickets[order.id];
      if (action === "start" && ticket.stage === "waiting") ticket.stage = "assembling";
      if (action === "finish" && ticket.stage === "assembling" && ticket.checked.every(Boolean)) {
        ticket.stage = "ready";
        save();
        toast("Заказ готов к выдаче");
        location.hash = "chef/cells/" + order.cell;
        return;
      }
    }
    save();
    render();
    if (action !== "reset") view.querySelector("h1").focus({ preventScroll: true });
  });

  return { show };
}
