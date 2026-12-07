# MyMoney Split 💰
**Your Money, Your Rules.**

A mobile-friendly personal budget tracker. This repository contains a working HTML/CSS/JavaScript Progressive Web App (PWA), not a Flutter project.

## Features
- Set monthly income in LKR
- **Manual budget allocation:** enter your own Needs, Wants and Savings amounts. The app does not calculate or apply a 50/30/20 split.
- Add, edit and delete expenses
- Quick Add shortcuts
- Savings goals and contributions
- Monthly spending and budget-usage summaries
- Dark/light appearance
- Export/import JSON backup
- Local device storage and offline caching after the first successful load

## Publish with GitHub Pages
1. Upload all files and the `icons` folder to the repository root (not inside another nested folder).
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then Save.
5. Wait for deployment, then open the Pages URL using HTTPS.

## Install on Android
Open the published HTTPS website in Chrome, wait for it to load, then use Chrome menu → **Install app** or **Add to Home screen**.

## Data & privacy
App data is stored in the browser on the device using localStorage. It is not automatically synced to GitHub or another device. Use Settings → Export backup regularly. Clearing browser/site data can remove app data.

## Project files
- `index.html` – app screens and forms
- `style.css` – responsive styling
- `script.js` – app behaviour and local data
- `manifest.json` – PWA installation metadata
- `service-worker.js` – offline caching
- `icons/` – app icons

## Version 1.0
Personal budgeting, expense tracking and savings goals.
