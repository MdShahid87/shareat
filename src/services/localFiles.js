/**
 * Stores and retrieves uploaded demo image blobs in browser IndexedDB; it does not upload files to a hosted storage service.
 */
const DB_NAME = "shareat-demo-files";
const STORE_NAME = "files";

// Open IndexedDB and create the object store when the database is first upgraded.
function openDb() {
  if (!globalThis.indexedDB)
    throw new Error("This browser does not support local demo file storage.");
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () =>
      request.result.createObjectStore(STORE_NAME, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error || new Error("Could not open local file storage."));
  });
}

export async function saveLocalFile(id, file) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put({
      id,
      blob: file,
      name: file.name,
      type: file.type,
    });
    tx.oncomplete = () => {
      db.close();
      resolve(id);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error("Could not save the local file."));
    };
  });
}

// Create a temporary browser URL so the saved blob can be shown as an image.
export async function loadLocalFile(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db
      .transaction(STORE_NAME, "readonly")
      .objectStore(STORE_NAME)
      .get(id);
    request.onsuccess = () => {
      db.close();
      resolve(
        request.result
          ? { ...request.result, url: URL.createObjectURL(request.result.blob) }
          : null,
      );
    };
    request.onerror = () => {
      db.close();
      reject(request.error || new Error("Could not load the local file."));
    };
  });
}

export async function deleteLocalFile(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error || new Error("Could not delete the local file."));
    };
  });
}
