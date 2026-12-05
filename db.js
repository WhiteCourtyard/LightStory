/* ============================================================
   全站共用 IndexedDB 封裝 (StoriesBeginDB v2)
   ============================================================ */
window.AppDB = (function () {
  const DB_NAME = "StoriesBeginDB";
  const DB_VERSION = 2;
  let dbPromise = null;
  let isResetting = false;

  function ensureStoresAndIndexes(db) {
    if (!db.objectStoreNames.contains("tabs")) {
      db.createObjectStore("tabs", { keyPath: "id" });
    }

    if (!db.objectStoreNames.contains("anniversaries")) {
      db.createObjectStore("anniversaries", { keyPath: "id" });
    }

    if (!db.objectStoreNames.contains("kv")) {
      db.createObjectStore("kv", { keyPath: "key" });
    }
  }

  function open() {
    if (isResetting) {
      return Promise.reject(new Error("資料庫正在重置中，請稍候..."));
    }
    if (dbPromise) return dbPromise;

    dbPromise = new Promise((resolve, reject) => {
      let req;
      try {
        req = indexedDB.open(DB_NAME, DB_VERSION);
      } catch (err) {
        dbPromise = null;
        reject(err);
        return;
      }

      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        ensureStoresAndIndexes(db);
      };

      req.onsuccess = () => {
        const db = req.result;
        if (isResetting) {
          try { db.close(); } catch (_) {}
          dbPromise = null;
          reject(new Error("資料庫正在重置中"));
          return;
        }
        db.onversionchange = () => {
          try { db.close(); } catch (_) {}
          dbPromise = null;
        };
        db.onclose = () => {
          dbPromise = null;
        };
        resolve(db);
      };

      req.onerror = () => {
        dbPromise = null;
        reject(req.error || new Error("開啟 IndexedDB 失敗"));
      };

      req.onblocked = () => {
        dbPromise = null;
        reject(new Error("資料庫開啟被其他分頁或舊連線阻塞，請關閉其他同源分頁後重試。"));
      };
    });

    return dbPromise;
  }

  async function listStoreNames() {
    const db = await open();
    return Array.from(db.objectStoreNames || []);
  }

  async function getAll(storeName) {
    const db = await open();
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve([]);
        return;
      }
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function getByIndex(storeName, indexName, query) {
    const db = await open();
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve([]);
        return;
      }
      const store = db.transaction(storeName, "readonly").objectStore(storeName);
      if (!store.indexNames.contains(indexName)) {
        resolve([]);
        return;
      }
      const req = query !== undefined
        ? store.index(indexName).getAll(query)
        : store.index(indexName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function countStore(storeName) {
    const db = await open();
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve(0);
        return;
      }
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).count();
      req.onsuccess = () => resolve(Number(req.result) || 0);
      req.onerror = () => reject(req.error);
    });
  }

  async function get(storeName, key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve(undefined);
        return;
      }
      const tx = db.transaction(storeName, "readonly");
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function put(storeName, value) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function bulkPut(storeName, items) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      (items || []).forEach((item) => store.put(item));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function replaceStore(storeName, items) {
    const db = await open();
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve();
        return;
      }
      const tx = db.transaction(storeName, "readwrite");
      const store = tx.objectStore(storeName);
      store.clear();
      (items || []).forEach((item) => store.put(item));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function remove(storeName, key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve();
        return;
      }
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function clearStore(storeName) {
    const db = await open();
    return new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(storeName)) {
        resolve();
        return;
      }
      const tx = db.transaction(storeName, "readwrite");
      tx.objectStore(storeName).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function clearAllStores() {
    const db = await open();
    const names = Array.from(db.objectStoreNames || []);
    if (!names.length) return;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(names, "readwrite");
      names.forEach((name) => tx.objectStore(name).clear());
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deleteDatabase(options = {}) {
    const { onBlocked, timeoutMs = 4500 } = options;
    isResetting = true;
    const pendingPromise = dbPromise;
    dbPromise = null;

    if (pendingPromise) {
      try {
        const db = await pendingPromise;
        db.close();
      } catch (_) {}
    }

    await new Promise((r) => setTimeout(r, 40));

    return new Promise((resolve, reject) => {
      let settled = false;
      let notifiedBlocked = false;

      const finishOk = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        setTimeout(() => { isResetting = false; }, 1200);
        resolve();
      };

      const finishErr = (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        isResetting = false;
        reject(err);
      };

      const timer = setTimeout(() => {
        finishErr(new Error("刪除資料庫逾時（可能仍被其他分頁佔用），請關閉其他同源分頁後重試。"));
      }, timeoutMs);

      let req;
      try {
        req = indexedDB.deleteDatabase(DB_NAME);
      } catch (err) {
        finishErr(err);
        return;
      }

      req.onsuccess = () => finishOk();
      req.onerror = () => finishErr(req.error || new Error("刪除資料庫失敗"));
      req.onblocked = () => {
        if (!notifiedBlocked) {
          notifiedBlocked = true;
          if (typeof onBlocked === "function") {
            try { onBlocked(); } catch (_) {}
          }
        }
      };
    });
  }

  return {
    name: DB_NAME,
    version: DB_VERSION,
    open,
    listStoreNames,
    getAll,
    getByIndex,
    countStore,
    get,
    put,
    bulkPut,
    replaceStore,
    remove,
    clearStore,
    clearAllStores,
    deleteDatabase,
    isResetting: () => isResetting
  };
})();
