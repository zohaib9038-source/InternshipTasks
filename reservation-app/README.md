# Restaurant Reservation App

A beginner-friendly React + Vite reservation form with live validation, IndexedDB storage, Workbox precaching and Background Sync.

## Requirements

- Node.js and npm
- Chrome or another browser with service worker support
- VS Code

## Install

```bash
npm install
```

## Run the mock API

Open a terminal:

```bash
npm run server
```

JSON Server runs at `http://localhost:3001`.

## Run the React app

Open another terminal:

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Test

1. Submit a valid reservation while online.
2. Check `db.json` to see the received reservation.
3. In Chrome DevTools, open Network and enable Offline.
4. Submit another valid reservation.
5. The form saves it in IndexedDB and shows: "Reservation saved – will be sent when online".
6. Open Application > IndexedDB > ReservationDB > reservations to inspect the saved item.
7. Switch back online. Background Sync should send the queued reservation when the browser supports and schedules it.
8. Check `db.json`; the successfully sent item should be removed from IndexedDB.

## Notes

- Background Sync is browser-dependent and may run after a short delay rather than immediately.
- If Background Sync is unavailable, the React app uses the `online` event as a fallback.
- The mock API is for local development only.
- Native IndexedDB is used; IndexedDB-Shim is not required in modern Chrome.
