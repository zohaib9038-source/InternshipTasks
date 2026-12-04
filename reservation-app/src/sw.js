import { precacheAndRoute } from "workbox-precaching";

precacheAndRoute(self.__WB_MANIFEST);

const DB_NAME = "ReservationDB";
const STORE_NAME = "reservations";

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "id",
          autoIncrement: true
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getReservations() {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const request = db
      .transaction(STORE_NAME, "readonly")
      .objectStore(STORE_NAME)
      .getAll();

    request.onsuccess = () => {
      db.close();
      resolve(request.result);
    };
    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
}

async function deleteReservation(id) {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).delete(id);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function notifyClients(type) {
  const clients = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true
  });

  clients.forEach((client) => client.postMessage({ type }));
}

async function syncReservations() {
  const reservations = await getReservations();

  for (const reservation of reservations) {
    const response = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation)
    });

    if (!response.ok) {
      throw new Error("Reservation request failed");
    }

    await deleteReservation(reservation.id);
  }

  if (reservations.length > 0) {
    await notifyClients("SYNC_SUCCESS");
  }
}

self.addEventListener("sync", (event) => {
  if (event.tag === "sync-reservations") {
    event.waitUntil(
      syncReservations().catch(async (error) => {
        await notifyClients("SYNC_FAILED");
        throw error;
      })
    );
  }
});
