GREEN PLATE - SPA SHELL

Run the project:
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open the terminal and run:

   npm install
   npm run dev

4. Open the localhost link shown in the terminal.

Simple code guide:
- src/App.jsx: Header, Menu page, Reserve page, navigation and install banner.
- src/router.js: Chooses the page from the URL.
- public/manifest.json: App name and install icons.
- public/service-worker.js: Caches the app files.

The install banner is browser-controlled. It appears only when the browser
supports beforeinstallprompt and the website meets PWA install requirements.
Use localhost or HTTPS to test it.
