function idbOpen() {
  return new Promise(function (resolve, reject) {
    var req = indexedDB.open('piedraycarbon', 1);
    req.onupgradeneeded = function (e) {
      var db = e.target.result;
      if (!db.objectStoreNames.contains('gallery')) db.createObjectStore('gallery');
      if (!db.objectStoreNames.contains('team')) db.createObjectStore('team');
      if (!db.objectStoreNames.contains('menu')) db.createObjectStore('menu');
      if (!db.objectStoreNames.contains('config')) db.createObjectStore('config');
    };
    req.onsuccess = function (e) { resolve(e.target.result); };
    req.onerror = function () { reject(req.error); };
  });
}

function idbGet(storeName) {
  return idbOpen().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readonly');
      var req = tx.objectStore(storeName).get('data');
      req.onsuccess = function () { resolve(req.result); db.close(); };
      req.onerror = function () { reject(req.error); db.close(); };
    });
  });
}

function idbPut(storeName, data) {
  return idbOpen().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readwrite');
      var req = tx.objectStore(storeName).put(data, 'data');
      req.onsuccess = function () { resolve(); db.close(); };
      req.onerror = function () { reject(req.error); db.close(); };
    });
  });
}
