GREEN PLATE - REACT RESTAURANT MENU

This is a beginner-friendly React + Vite project.

HOW TO RUN

1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Make sure Node.js is installed.
4. Open the VS Code terminal in this folder.
5. Run these commands:

   npm install
   npm run build
   npm run preview

6. Open the local URL shown in the terminal.

IMPORTANT OFFLINE TEST

Use the production preview (npm run build, then npm run preview), not the
Vite development server. The service worker precaches the production app files.
Open the page once while online and wait for the service worker to activate.
Then open Chrome DevTools > Network, select Offline, and refresh.

To check the cache:
Chrome DevTools > Application > Cache Storage > green-plate-react-v1

LIGHTHOUSE

Run Lighthouse in Chrome DevTools after opening the production preview.
The project includes offline caching, but the exact Lighthouse score depends
on your browser and audit version. Run the audit to confirm whether it reaches 90.

WHERE TO EDIT

- src/App.jsx: React menu and category filter
- src/style.css: page design and responsive grid
- public/menu.json: menu items
- public/service-worker.js: offline cache
- public/images/: local food images

If you change the built asset names or cache files, update FILES_TO_CACHE
in public/service-worker.js and change CACHE_NAME to a new version.
