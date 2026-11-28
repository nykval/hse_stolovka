/* The local HTML keeps demonstration orders in this browser. The server
   supplies data-orders="server" on its copy of the same page. */
const PeremenaOrders = (() => {
  const local = document.documentElement.dataset.orders === "local";
  const { cellsFullMessage, orderCodesFullMessage, firstFreeCell, orderProgress, readyAfter } = PeremenaCatalog;
  const asReceipt = (row) => ({ ...row, ...orderProgress(row) });
  let database;
  function openDatabase() {
    if (!database)
      database = new Promise((resolve, reject) => {
        const request = indexedDB.open("peremena-offline-orders", 4);
        request.onupgradeneeded = (event) => {
          if (event.oldVersion === 0) {
            const orders = request.result.createObjectStore("orders", {
              keyPath: "number",
              autoIncrement: true,
            });
            orders.createIndex("requestId", "requestId", { unique: true });
          }
          const store = request.transaction.objectStore("orders");
          if (event.oldVersion < 2) store.createIndex("campusDay", ["campusId", "date"]);
          if (event.oldVersion < 3) store.createIndex("campus", "campusId");
          store.createIndex("dateSlot", ["date", "slot"]);
          if (event.oldVersion > 0 && event.oldVersion < 3) {
            const scan = store.openCursor();
            scan.onsuccess = () => {
              const cursor = scan.result;
              if (!cursor) return;
              const row = cursor.value;
              const campusId = row.campusId || PeremenaCatalog.defaultCampus.id;
              cursor.update({ ...row, campusId, pickupCell: null, createdAt: 0 });
              cursor.continue();
            };
          }
        };
        request.onsuccess = () => {
          request.result.onversionchange = () => {
            request.result.close();
            database = null;
          };
          resolve(request.result);
        };
        request.onerror = () => reject(request.error);
      }).catch((error) => {
        database = null;
        throw error;
      });
    return database;
  }
  async function transaction(mode, operation) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("orders", mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () =>
        reject(tx.error || new Error("Изменение заказа отменено"));
      operation(tx.objectStore("orders"), (value) => {
        result = value;
      });
    });
  }
  async function api(path, options = {}) {
    const response = await fetch(path, { cache: "no-store", ...options });
    if (path === "/api/orders" && options.method === "POST" && response.status === 409)
      return response.json();
    if (!response.ok)
      throw new Error(
        response.status === 403
          ? "Проверьте ключ кухни."
          : "Не удалось получить ответ. Попробуйте ещё раз.",
      );
    return response.json();
  }
  function refreshCells(store, rows) {
    const now = Date.now();
    const legacy = [];
    for (const row of rows) {
      if (row.status === "collected") continue;
      if (!row.createdAt) {
        legacy.push(row);
      } else if (orderProgress(row, now).status === "collected") {
        row.status = "collected";
        row.pickupCell = null;
        store.put(row);
      }
    }
    for (const row of legacy) {
      row.pickupCell ??= firstFreeCell(rows.filter((other) => other.campusId === row.campusId));
      if (row.pickupCell) {
        row.createdAt = now - readyAfter;
        store.put(row);
      }
    }
  }
  function list() {
    if (!local) return api("/api/orders");
    return transaction("readwrite", (store, done) => {
      const request = store.getAll();
      request.onsuccess = () => {
        refreshCells(store, request.result);
        done(request.result.reverse().map(asReceipt));
      };
    });
  }
  function submit(payload) {
    if (!local)
      return api("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    const { dayForDate, describeLine, slots, findCampus, defaultCampus } =
      PeremenaCatalog;
    const campus =
      payload.campusId === undefined
        ? defaultCampus
        : findCampus(payload.campusId);
    if (!campus) throw new Error("Выберите корпус из списка.");
    const day = dayForDate(payload.date, campus.id);
    const lines = day && payload.lines.map((l) => describeLine(day, l));
    if (
      !lines?.length ||
      lines.some((l) => !l) ||
      !slots.includes(payload.slot)
    )
      throw new Error("Проверьте состав заказа.");
    const receipt = {
      campusId: campus.id,
      date: day.date,
      slot: payload.slot,
      requestId: payload.requestId,
      lines,
      total: lines.reduce((sum, l) => sum + l.price * l.qty, 0),
      status: "received",
    };
    return transaction("readwrite", (store, done) => {
      const prior = store.index("requestId").get(payload.requestId);
      const range = IDBKeyRange.bound([receipt.date, PeremenaCatalog.slotStart(receipt.slot)], [receipt.date, receipt.slot]);
      const count = store.index("dateSlot").count(range);
      // IndexedDB executes these requests in order within the same write transaction.
      count.onsuccess = () => {
        if (!prior.result && count.result >= PeremenaCatalog.maxOrdersPerSlot) {
          done({ error: PeremenaCatalog.slotLimitMessage });
          return;
        }
        const assigned = store.index("campus").getAll(prior.result?.campusId ?? receipt.campusId);
        assigned.onsuccess = () => {
          refreshCells(store, assigned.result);
          if (prior.result) {
            done(asReceipt(assigned.result.find((row) => row.number === prior.result.number)));
            return;
          }
          const pickupCell = firstFreeCell(assigned.result);
          const pickupCode = PeremenaCatalog.choosePickupCode(assigned.result.filter((row) => row.date === receipt.date));
          if (!pickupCell || !pickupCode) {
            done({ error: pickupCell ? orderCodesFullMessage : cellsFullMessage });
            return;
          }
          const order = { ...receipt, pickupCode, pickupCell, createdAt: Date.now() };
          const saved = store.add(order);
          saved.onsuccess = () => done(asReceipt({ ...order, number: saved.result }));
        };
      };
    });
  }
  function kitchen(key, campusId = "") {
    return local
      ? list().then((rows) =>
          campusId
            ? rows.filter(
                (row) =>
                  (row.campusId || PeremenaCatalog.defaultCampus.id) ===
                  campusId,
              )
            : rows,
        )
      : api(
          "/api/kitchen" +
            (campusId ? "?campus=" + encodeURIComponent(campusId) : ""),
          { headers: { authorization: "Bearer " + key } },
        );
  }
  function advance(number, status, key) {
    if (!local)
      return api("/api/kitchen", {
        method: "POST",
        headers: {
          authorization: "Bearer " + key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ number, status }),
      });
    return transaction("readwrite", (store, done) => {
      const read = store.get(number);
      read.onsuccess = () => {
        const row = read.result;
        if (!row || status !== "ready" || orderProgress(row).status !== "ready") {
          done(false);
          return;
        }
        store.put({ ...row, status: "collected", pickupCell: null });
        const campusOrders = store.index("campus").getAll(row.campusId);
        campusOrders.onsuccess = () => {
          const waiting = campusOrders.result.find((other) => other.status !== "collected" && other.pickupCell == null);
          if (waiting) store.put({ ...waiting, pickupCell: row.pickupCell, createdAt: Date.now() - readyAfter });
        };
        done(true);
      };
    });
  }
  return { local, list, submit, kitchen, advance };
})();
