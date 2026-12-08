# MyMoney Split

A mobile-friendly, installable Progressive Web App (PWA) for personal budgeting. Designed for LKR and offline use after the first successful load.

## Features
- Add multiple income records (salary, overtime, bonus, etc.).
- Set custom Needs / Wants / Savings percentages. The three percentages must total 100%.
- Automatically calculates category allocations from total income.
- Add and delete expenses with category and date.
- Money Tree growth is based on the **total current savings balance** (total income minus total recorded expenses).
- Monthly and yearly financial history.
- Export and import a JSON backup.
- Local device storage and offline caching.

## Publish with GitHub Pages (phone-friendly)
1. Create a new public GitHub repository.
2. Upload **all files and folders inside this ZIP**. Do not upload only the ZIP file.
3. Open the repository's **Settings**.
4. Find **Pages** (sometimes under the Code and automation section).
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then Save.
7. Wait for GitHub Pages to publish. Open the website link GitHub displays.
8. Open the published site in Chrome. Use the browser menu and choose **Install app** or **Add to Home screen**.

## Important
- The app stores data in this browser on this device. Clearing browser/app data can remove it. Export backups regularly.
- GitHub Pages requires an internet connection for the first visit and initial service-worker caching. After that, the app shell works offline.
- Data does not automatically sync between devices. Cloud backup/sync is not included in this version.
- Savings is calculated as total income minus total expenses. For a dedicated savings account balance, record transfers/withdrawals consistently; a future version can add explicit savings transactions.
