# Deployment (beginner guide)
Order: GitHub -> Neon (database) -> Render (backend) -> Cloudflare Pages (frontend) -> connect them.
Free tiers change; check each site's current pricing/limits. Render free services sleep after inactivity (first request can take ~30–60 s).

## 0. Test locally first (recommended)
Backend: `cd backend && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && pytest && uvicorn app.main:app --reload`
Frontend: `cd frontend && npm install && cp .env.example .env && npm run dev` (open http://localhost:5173)

## 1. GitHub
github.com -> sign up -> "+" (top right) -> New repository -> name `vedic-janma-patrika` -> Create. Click "uploading an existing file", drag in the CONTENTS of the unzipped folder (backend, frontend, database, docs, scripts, render.yaml, .gitignore, README.md) -> Commit changes.

## 2. Neon
neon.tech -> sign up -> Create project (name it, pick the region closest to your users) -> on the dashboard click "Connect" and copy the connection string (starts with `postgresql://`, contains `sslmode=require`). Keep it secret.
Seed: on your computer, in the project root: `pip install "psycopg[binary]"` then (Mac/Linux) `DATABASE_URL="paste-string" python scripts/seed.py`; (Windows PowerShell) `$env:DATABASE_URL="paste-string"; python scripts/seed.py`. Expect counts: nakshatra_padas 108.
(Alternative with no Python: Neon dashboard -> SQL Editor -> paste `database/schema.sql` -> Run. The seed script is still needed for data.)

## 3. Backend on Render
render.com -> New + -> Blueprint (or Web Service) -> connect GitHub repo. If Web Service: Root Directory `backend`, Build `pip install -r requirements.txt`, Start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`, Plan Free, Health Check Path `/api/health`.
Environment variables: `DATABASE_URL` (Neon string), `CORS_ORIGINS` (your Cloudflare URL, set after step 4; no trailing slash), `NOMINATIM_USER_AGENT` (e.g. `vedic-janma-patrika/1.0 (you@example.com)`), `PYTHON_VERSION` 3.11.9.
Open `https://YOUR-SERVICE.onrender.com/api/health` -> should show `{"status":"ok"...}`; `/docs` shows the API docs.

## 4. Frontend on Cloudflare
Your repo root must show `backend`, `frontend`, `database`, ... (not one extra wrapping folder).
dash.cloudflare.com -> Workers & Pages -> Create. Connect GitHub, pick the repo.
- Root directory / Path: `frontend`  (if the build log says it cannot find package.json, this is wrong)
- Build command: `npm run build`
- Pages: Output directory `dist`. Workers: Deploy command `npx wrangler deploy` (frontend/wrangler.jsonc is included).
- Variable: `VITE_API_URL` = your Render URL (no trailing slash).
If the log complains about package-lock.json (`npm ci`), run `npm install` inside `frontend` on your computer once and upload the generated `frontend/package-lock.json` to GitHub.

## 5. Connect and test
Copy the Cloudflare URL (e.g. `https://xxx.pages.dev`) -> Render -> Environment -> set `CORS_ORIGINS` to it -> redeploy. Open the site -> Create -> search a place -> Generate.

## Common errors
- "Cannot reach the server": Render is waking up (wait a minute) or `VITE_API_URL` is wrong; rebuild the frontend after changing it.
- Browser console CORS error: `CORS_ORIGINS` must exactly match the site URL (https, no trailing slash).
- Render build fails on pyswisseph: set `PYTHON_VERSION` to 3.11.9 (a prebuilt wheel exists).
- Place search fails/429: Nominatim allows ~1 request/second; set a real `NOMINATIM_USER_AGENT`; or type latitude/longitude manually.
- Blank page on refresh at /create: on Workers this is handled by wrangler.jsonc; on Pages add a `_redirects` file containing `/* /index.html 200`.
- "Saving is unavailable": `DATABASE_URL` missing/incorrect.
- Never put the database URL in frontend variables (anything `VITE_*` is public).
