# Robert Jenkins Growth Studio: React landing page

Single-page React (Vite) landing page with a validated registration form connected to the supplied local Python API.

## Requirements
Node.js 18+ and Python 3.10+ (standard library only).

## Install and run
```bash
npm install

# terminal 1: registration API on http://127.0.0.1:8765
python registration_api/server.py

# terminal 2: dev server on http://127.0.0.1:5173
npm run dev
```
The API allows CORS only from `http://127.0.0.1:5173`, so use that address (not `localhost`).
Optional: copy `.env.example` to `.env` to change `VITE_API_BASE_URL`.

## Build and preview
```bash
npm run build      # output in dist/
npm run preview -- --port 5173
npm run lint       # Airbnb React/JSX rules
```

## Structure
```
src/
  App.jsx, main.jsx
  assets/                 logo (SVG)
  hooks/                  useReveal.js, useScrollMetrics.js
  styles/                 global.css (variables, reset) and App.module.css
  components/
    Header/ Hero/ Approach/ Audience/ RegistrationForm/ Footer/ BackToTop/
    (each folder has a .jsx and a matching .module.css)
registration_api/         supplied local API (server.py)
qa/                       QA_TEST_CASES.csv, REPORT.md, screenshots, Lighthouse reports, run_qa.py
```

## Notes
- Semantic HTML5, CSS Modules, no inline styles, no external fonts, scripts or UI libraries.
- CSS animations (honours `prefers-reduced-motion`).
- Breakpoints: 768px and 480px; tested at 320, 390, 768 and 1440px.
- Form: controlled inputs, client validation matching the API, field-level and form-level errors, submit disabled while sending.
- Do not commit `registrations.sqlite3` (git-ignored).
- Test results and limitations: see `qa/REPORT.md` and `COMPLETION_NOTE.txt`.
