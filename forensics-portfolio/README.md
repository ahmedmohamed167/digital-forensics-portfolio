# Digital Forensics Academic Portfolio — Ahmed Mohamed Ali

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide + React Router (HashRouter).
Faculty of Artificial Intelligence, Egyptian Russian University — Cybersecurity, 2026.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # type-checks, then outputs ./dist
npm run preview
```

## Configure (edit before publishing)
| What | Where |
|---|---|
| GitHub profile/repo URL, optional e-mail | `src/config.ts` (empty = button shows "not configured", no fake link) |
| Activity content, references, status labels | `src/data/activities.ts` |
| Profile, education, skills | `src/data/profile.ts` |
| Report PDFs | put file in `public/reports/`, then set `reportFile: 'reports/activity-01.pdf'` on that activity |

## Publish on GitHub Pages
1. Create a repository on GitHub (any name) and push this project to the `main` branch:
   ```bash
   git init && git add . && git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
   git push -u origin main
   ```
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push.
   Your site appears at `https://<YOUR-USERNAME>.github.io/<YOUR-REPO>/`.

No base-path edit is needed: Vite uses `base: './'` and the app uses hash routes (`/#/activity/...`), so it works under any repository name.

## Academic transparency
Activities 02 and 04 are labelled as design/procedure work with practical validation pending. Activity 03 is an open-source assessment. No findings, screenshots, device data or logs are invented; add real evidence only after performing the exercises.
