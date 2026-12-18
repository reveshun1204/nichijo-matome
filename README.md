# Nichijo Matome — prototype

A static, single-page prototype of 日常まとめ ("daily summary"), built to be
hosted on **GitHub Pages** and added to an iPhone home screen as a PWA, so it
opens like a standalone app instead of inside Muse.

**This prototype contains demo data only.** No real schedule, tasks, records,
or secrets are included, and nothing here talks to a server. Tasks and memo
edits are kept in the browser's `localStorage` on the device that opened it.

## What's in here

| File | Purpose |
|---|---|
| `index.html` | The whole app: one-screen diner home, TODAY/TOMORROW ticket, English speech bubble, Schedule / Tasks / Memo sheets |
| `manifest.webmanifest` | PWA manifest (name, colors, standalone display) |
| `sw.js` | Service worker: caches the app shell so it opens offline |
| `icon.svg` | Home-screen icon (Louie the wolf, diner colors) |
| `README.md` | This file |

Design notes: American-diner look, English UI, no scrolling on the home
screen, functions open as bottom sheets. Mobile-first.

## Try it locally

Service workers need HTTP(S), so serve the folder instead of opening the file:

```sh
cd nichijo-matome
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish on GitHub Pages

1. Create a repository (for example `nichijo-matome`) and push these files to
   its root on the `main` branch.
2. In the repository: **Settings → Pages → Build and deployment →
   Deploy from a branch → `main` / `/ (root)`**.
3. The site appears at `https://<username>.github.io/nichijo-matome/`.
4. On iPhone, open that URL in Safari → Share → **Add to Home Screen**.
   It then launches full-screen with its own icon, like an app.

Note: GitHub Pages sites are public. That is fine for this demo-data
prototype, but real personal data must never be committed to the repository —
it would be readable by anyone with the URL. Real data belongs behind login
(see below), not in the static files.

## Roadmap: from prototype to real app

GitHub Pages only serves static files, so accounts and data need a backend.
Planned shape:

1. **Supabase** (free tier) for Postgres data + auth + row-level security.
   Tables for tasks, memo/records, and cached calendar events; every row
   scoped to the single owner account.
2. **LINE Login** as the sign-in method (via Supabase custom OAuth / an Edge
   Function that verifies the LINE ID token), restricted to the owner's
   LINE user ID so nobody else can get in. The official LINE account can
   later push reminders.
3. **Google Calendar** read-only sync through a server-side function, so
   OAuth tokens never reach the browser.
4. **Custom domain** pointed at GitHub Pages (or the frontend moved to a
   host with better headers), keeping the same PWA install flow.
5. Data migration from the Muse Space version of 日常まとめ (tasks,
   records) into Supabase once login is in place.

Until step 2 exists, keep this repository demo-only.

Note: the 42 background scenes live in `scenes/scene-00.js` …
`scene-41.js`, each a data URI, because the push path only carries UTF-8
text. The page loads one scene file at random per visit; the service
worker runtime-caches scenes as they are seen. `assets.js` and the
source `.webp` files in `assets/` are the old 3-scene set, kept locally
only and not pushed.
