/* The local HTML keeps demonstration orders in this browser. The server
   supplies data-orders="server" on its copy of the same page. */
const PeremenaOrders = (() => {
  const local = document.documentElement.dataset.orders === "local";
  const nextStatus = {
    received: "preparing",
    preparing: "ready",
    ready: "collected",
  };
  let database;
  function openDatabase() {
    if (!database)
      database = new Promise((resolve, reject) => {
        const request = indexedDB.open("peremena-offline-orders", 1);
        request.onupgradeneeded = () => {
          const orders = request.result.createObjectStore("orders", {
            keyPath: "number",
            autoIncrement: true,
          });
          orders.createIndex("requestId", "requestId", { unique: true });
        };
        request.onsuccess = () => resolve(request.result);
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
    if (!response.ok)
      throw new Error(
        response.status === 403
          ? "Проверьте ключ кухни."
          : "Не удалось получить ответ. Попробуйте ещё раз.",
      );
    return response.json();
  }
  function list() {
    if (!local) return api("/api/orders");
    return transaction("readonly", (store, done) => {
      const request = store.getAll();
      request.onsuccess = () => done(request.result.reverse());
    });
  }
  function submit(payload) {
    if (!local)
      return api("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    const { menu, describeLine, slots, findCampus, defaultCampus } =
      PeremenaCatalog;
    const campus =
      payload.campusId === undefined
        ? defaultCampus
        : findCampus(payload.campusId);
    if (!campus) throw new Error("Выберите корпус из списка.");
    const day = menu.days.find((d) => d.date === payload.date);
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
      prior.onsuccess = () => {
        if (prior.result) {
          done(prior.result);
          return;
        }
        const saved = store.add(receipt);
        saved.onsuccess = () => done({ ...receipt, number: saved.result });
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
        if (row && row.status === status && nextStatus[status])
          store.put({ ...row, status: nextStatus[status] });
        done(true);
      };
    });
  }
  return { local, list, submit, kitchen, advance };
})();
