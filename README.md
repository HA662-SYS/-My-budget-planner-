# MyMoney Split 💰
**Your Money, Your Rules.**

A mobile-friendly personal finance and budgeting PWA built with HTML, CSS and JavaScript.

## Main features
- Add income entries at different times (salary, overtime, bonus, other income)
- Monthly income total updates automatically from all income entries
- Set a custom percentage ratio for Needs, Wants and Savings
- Ratio must total 100%; no fixed 50/30/20 rule is imposed
- Budget amounts are recalculated automatically whenever monthly income or the ratio changes
- Add, edit and delete expenses
- Quick Add expense shortcuts
- Savings goals and contributions
- Monthly spending and budget-usage summaries
- Dark/light theme
- Export/import JSON backup
- Local device storage and offline caching after the first successful load

## Example
If your custom ratio is Needs 50%, Wants 30%, Savings 20%, and you add income records totalling Rs. 130,000 for the month, the app allocates Rs. 65,000, Rs. 39,000 and Rs. 26,000 respectively. Change the ratio at any time; the allocations update automatically.

## Publish with GitHub Pages
1. Upload all files and the `icons` folder to the repository root (not inside another nested folder).
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then Save.
5. Wait for deployment, then open the Pages URL using HTTPS.

## Install on Android
Open the published HTTPS website in Chrome, wait for it to load, then use Chrome menu → **Install app** or **Add to Home screen**.

## Data & privacy
Income entries, ratios, expenses and goals are stored in the browser on this device using localStorage. They are not automatically synced to GitHub or another device. Use Settings → Export backup regularly. Clearing browser/site data can remove app data. Income totals and splits are calculated for the current calendar month.

## Project files
- `index.html` – app screens and forms
- `style.css` – responsive styling
- `script.js` – app behaviour, custom ratio calculations and local data
- `manifest.json` – PWA installation metadata
- `service-worker.js` – offline caching
- `icons/` – app icons

## Version 1.1
Custom ratio money split and multiple income entries.
