# Feelora frontend

React and Vite static site based on hemantrajpawar/PhotoFilmoGraphy main, commit 2b237ad. No backend, authentication, database or credentials required.

Use Node 22.12+ and npm. Run `npm ci` then `npm run dev`. Run `npm run build` to generate dist and `npm run preview` to test it locally.

Deploy the contents of dist at the site root using static hosting. Rewrite unknown paths to /index.html with status 200 so direct visits and refreshes work. A _redirects file is included for hosts supporting that format. Do not open index.html via file://.

## Before launch

- Set contact.whatsapp in src/lib/siteConfig.js to the studio number with country code (digits only). If blank, WhatsApp asks the visitor to choose a chat. The visitor reviews the message and sends it. Verify studio@feelora.com before publishing.
- Replace the draft founder profile, sample imagery and any placeholder testimonials with approved client material. Fonts load from Google Fonts.
- The wedding section uses its photo by default. To enable video, add public/videos/wedding.mp4 and put VITE_WEDDING_VIDEO=/videos/wedding.mp4 in .env.local before building. All VITE_ settings are public.
- Rebuild after changes.
