# INFANT engagement dashboard: frontend

The website for the INFANT Research Centre engagement dashboard (https://dashboard.infantcentre.ie),
built with React. It shows social media, KPI, press, events, conference and publication figures,
and the quarterly and AI reports.

All the data comes from the backend, which is in a separate repo:
`somivinnakota/infant-dashboard-backend`. **Server setup, putting changes live, and what to do when
something stops working are all in the backend's README.**

## Running it on a laptop

Needs Node.js 22 (the version is in `.nvmrc`) and the backend running on http://127.0.0.1:5000.

```bash
git clone https://github.com/somivinnakota/frontend.git
cd frontend
npm install
npm start          # opens http://localhost:3000
```

## Tests and building

```bash
npm test           # runs the tests (press "a" to run them all, "q" to quit)
npm run build      # makes the finished website in build/
```

GitHub runs the tests and a build on every push, and shows a red cross next to the commit if
either fails. On the server, the backend's `deploy/update.sh` builds and publishes the site.

The built site calls the backend on the same web address it is served from (`/api/...`), so it
needs no settings. To point a build at a different backend, set `REACT_APP_API_URL`, for example
`REACT_APP_API_URL=https://test.example.ie npm run build`. On a laptop it uses
http://127.0.0.1:5000 (see `src/config.js`).

## Where things are

| File or folder | What it does |
|---|---|
| `src/App.js` | The sidebar, top bar and the list of pages (routes) |
| `src/App.css` | All the styling. The colours are at the top (INFANT purple and gold) |
| `src/pages/` | One file per page in the sidebar |
| `src/pages/Overview.js` | Research impact: headline figures, impact scores, SDGs |
| `src/pages/SocialMedia.js` | Instagram, Facebook, LinkedIn and Mailchimp tabs |
| `src/pages/KPIDashboard.js`, `PressTracker.js`, `Events.js`, `Conferences.js` | Pages built on an uploaded sheet |
| `src/pages/Publications.js` | The INFANT publication list and the "Organise" view for adding papers by hand |
| `src/pages/QuarterlyReport.js`, `AIReports.js` | The reports |
| `src/components/SmartSheet.js` | Upload, preview, undo and table view shared by the sheet pages |
| `src/components/PlatformPanel.js` | A social media platform's cards and charts |
| `src/components/ChartStyles.js` | The look of every chart's tooltip and axis labels |
| `src/utils/` | Talking to the backend, PDFs, spreadsheets, error messages |
| `src/config.js` | Where the backend is |
| `public/` | The page template, browser-tab icon and app name |

## Common changes

- **Text or a figure on a page:** find it in `src/pages/`. The Overview's headline figures are not
  here; they come from `impact-data.json` in the backend.
- **A colour:** change it at the top of `src/App.css`, and every page follows.
- **A new page:** add a file in `src/pages/`, then add it to the sidebar and the routes in `src/App.js`.