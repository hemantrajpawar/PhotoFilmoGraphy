# PhotoFilmo / Feelora — independent MERN source

React + Vite + TanStack Router, Express/Node.js, MongoDB/Mongoose. The six public pages, original page copy, styles, responsive classes, animation components, film transitions, gallery and contact workflow are retained from the export. The `.txt` suffixes on the uploaded source were removed so the files are executable source files again. No hosted platform SDK, application ID, managed worker, analytics or build plugin is required at runtime.

## Important: original photographs are not bundled

The input ZIP contained no photograph binaries. It referenced 23 distinct PNGs on the original hosting service. DNS/network access to that host was unavailable in the conversion environment; no original PNG could be downloaded. `public/images/` contains a neutral fallback SVG, not a replacement photograph. Exact local PNG filenames are already wired into the website. The image wrapper retains the original sizing, crop and focal-point intent. Do not publish until the original photos are restored if matching the original appearance is essential.

Run `npm run images:download` on a machine with internet access (no npm install is needed for this particular command; it uses Node's fetch). It downloads the exact original PNG URLs listed in `scripts/image-manifest.json`, validates PNG signatures, saves to `public/images/` and skips valid files already present. If a source has been deleted or access is denied, obtain the matching original file from your export/media library and save it under the manifest filename. This is a one-time migration step only. Once all 23 originals are present, the website serves local images and does not contact the former hosting service. The original Google Fonts links are retained to preserve typography.

## Local development (Node.js 20.19+ or 22+, MongoDB local or Atlas)

1. Extract this ZIP and open a terminal in `PhotoFilmo-MERN`.
2. Copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`).
3. Set `MONGODB_URI` to your running MongoDB instance. Generate a secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` and paste it into `AUTH_SECRET`. Do not commit `.env`.
4. Run `npm run images:download` and recover any missing files manually.
5. Run `npm install` then `npm run dev`.
6. Open http://localhost:5173. Express is at http://localhost:5000; Vite proxies `/api` to it. API health: http://localhost:5000/api/health.

## Authentication and data

- Existing auth screens are retained and wired to local `/api/auth` endpoints. `/login`, `/register`, `/forgot-password`, `/reset-password` and `/mfa` are available as standalone routes. The original public pages remain public, with no new login gates or buttons added to those pages.
- MongoDB stores users, salted scrypt password hashes, verification state, hashed session/reset tokens and encrypted authenticator secrets. Sessions use HttpOnly same-origin cookies. Email OTP and reset messages require SMTP settings in `.env`. No fake OTP or bypass is included.
- Google login is optional and needs your own Google OAuth credentials. Register the exact redirect URI `APP_ORIGIN/api/auth/provider/google/callback` with Google. Account linking is not automatic; existing email users must sign in with their existing method. Google-only users can set a password using email reset if SMTP is configured.
- Optional authenticator-app TOTP MFA and factor management are implemented. SMS MFA, remembered devices, non-Google OAuth/enterprise SSO, private-app approval and MCP consent are not implemented in this migration; relevant retained template controls report unavailable or are disabled by sign-in configuration. No original user records or credentials were included in the source export; users need to register or be separately migrated through a verified export.
- Gallery and services data stay as in the original React source; Express also exposes `GET /api/gallery` and `GET /api/services`. No unrequested contact submission or database collection was added: the original form explicitly copies or opens WhatsApp/email rather than submitting to the site. Contact details and founder profile remain in `src/lib/siteConfig.js` exactly as in the source, including any blank/draft fields.

## Production

Run `npm run build`, set `APP_ORIGIN` to the real HTTPS origin, configure MongoDB/SMTP/Google if needed, set `NODE_ENV=production`, then `npm start`. Express serves `dist`, the public images, APIs and SPA routes. Use HTTPS in production; production cookies are secure. Configure a reverse proxy if applicable and review security/rate-limiting before public deployment. If you choose a different local client/backend port, update `vite.config.js` and `APP_ORIGIN` accordingly.

## Verification status

`npm test` runs four dependency-free checks (password hashing, safe redirects, input validation, asset manifest/runtime reference scan). JavaScript syntax checks were run for server and utility files. These checks passed during conversion. The environment could not download npm packages, so there is no verified lockfile or installed dependency folder, and no confirmed successful Vite build, visual comparison, live MongoDB, SMTP or OAuth integration test. Run `npm install`, `npm run build`, `npm test`, then test public pages and auth with your configured database before deployment. No claim of pixel-perfect rendered output is made until images are recovered and a browser comparison is possible.
