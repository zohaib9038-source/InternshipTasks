# Green Plate Restaurant

A responsive restaurant website built with React and Vite. Users can browse food items, filter the menu by category, and request a table reservation.

## Project Overview

Green Plate Restaurant provides:

- Responsive restaurant menu.
- Menu filtering by category.
- Food images, descriptions and prices.
- Table reservation form.
- Client-side routing between Menu and Reserve pages.
- Browser Back and Forward navigation support.
- Progressive Web App (PWA) installation support.
- Service worker caching for offline access to cached resources.

## Technologies Used

- React 18
- JavaScript
- HTML5
- CSS3
- Vite 5
- Progressive Web App (PWA)

## Project Structure

```text
08-client-side-routing/
├── public/
│   ├── icons/
│   ├── images/
│   ├── manifest.json
│   ├── menu.json
│   └── service-worker.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── router.js
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── SECURITY.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd 08-client-side-routing
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the localhost URL provided by Vite in your browser.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts development server |
| `npm run build` | Creates production build |
| `npm run preview` | Previews production build |

## Build for Production

Run:

```bash
npm run build
```

Vite generates the production files inside the `dist/` directory.

To test the production build locally:

```bash
npm run preview
```

## Deployment Guide

This project can be deployed using static hosting platforms such as Vercel or Netlify.

### Deployment Steps

1. Push the project to GitHub.
2. Import the GitHub repository into your hosting platform.
3. Select Vite as the framework preset.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Deploy the project.
7. Open the live URL and test both `/menu` and `/reserve`.

Configure SPA fallback or rewrite rules so direct navigation to `/menu` and `/reserve` serves `index.html`.

Enable HTTPS for the deployed website.


## Lighthouse Quality Review

The project was tested using Google Lighthouse on the production build.

### Lighthouse Results

Category            Required Score        Achieved Score 

 Performance             95+                 99 
 Accessibility           90+                 91 
Best Practices           90+                 96 

### Review Summary

**Performance**
- Optimized the website to improve loading speed.
- Tested the production build using Lighthouse.
- Achieved a Performance score of 99.

**Accessibility**
- Checked website accessibility using Lighthouse.
- Reviewed page elements and text contrast.
- Achieved an Accessibility score of 91.

**Best Practices**
- Added a Content Security Policy (CSP) meta tag.
- Restricted JavaScript to trusted same-origin sources.
- Reviewed browser security practices.
- Achieved a Best Practices score of 96.

### Conclusion

The project achieved the required Lighthouse targets for Performance, Accessibility and Best Practices based on the recorded audit results.

## Security Review

Security measures are documented in [SECURITY.md](./SECURITY.md).

These include:

- Content Security Policy (CSP).
- Client-side input validation.
- Safe content rendering.
- HTTPS deployment recommendation.
- Server-side validation recommendations for future backend integration.

## Handover Checklist

- [ ] Install dependencies using `npm install`.
- [ ] Verify the website using `npm run dev`.
- [ ] Generate production files using `npm run build`.
- [ ] Test the production build using `npm run preview`.
- [ ] Verify Menu and Reserve routes.
- [ ] Check the deployed website using Lighthouse.
- [ ] Confirm HTTPS is enabled.
- [ ] Review README.md and SECURITY.md.
- [ ] Share the GitHub repository and live website URL.

## Project Limitations

- Reservation requests currently display a confirmation message and are not stored on a backend.
- Menu data is loaded from a local JSON file.
- Server-side validation and database integration are recommended for a production reservation system.

## License

This project is developed for educational purposes.