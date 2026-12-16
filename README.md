# Feelora frontend

React and Vite static site based on hemantrajpawar/PhotoFilmoGraphy main. No backend, authentication, database or credentials required.

Use Node 22.12+ and npm. Run `npm ci` then `npm run dev`. Run `npm run build` to generate dist and `npm run preview` to test it locally.

Deploy the contents of dist at the site root using static hosting. Rewrite unknown paths to /index.html with status 200 so direct visits and refreshes work. A _redirects file is included for hosts supporting that format. Do not open index.html via file://.

## Before launch

- Set contact.whatsapp in src/lib/siteConfig.js to the studio number with country code (digits only). If blank, WhatsApp asks the visitor to choose a chat. The visitor reviews the message and sends it. Verify studio@feelora.com before publishing.
- Set the Instagram profile in `src/lib/siteConfig.js`. Until then the social menu links to the Instagram homepage.
- Replace the sample imagery and draft founder profile in `src/lib/siteConfig.js`. Set `founder.isDraft` to false when the biography is approved. The testimonial carousel replaces previews as soon as an approved entry exists in `src/lib/testimonialsData.js`.
- The five MP4s in `public/videos/` are short, silent photo previews. Replace them with approved films and change the “Film previews” label in `src/components/home/MusicPlayer.jsx`.
- The wedding section uses its photo by default. To enable video, add public/videos/wedding.mp4 and put VITE_WEDDING_VIDEO=/videos/wedding.mp4 in .env.local before building. All VITE_ settings are public.
- Rebuild after changes.

## Theme and scrolling

Edit the colour variables in `src/index.css` for the black, warm white and muted gold palette. Instrument Serif and Instrument Sans are bundled locally via Fontsource. Display crops for sample images are scoped to their filenames.

Use `.scene` for each full-screen section. The header and sections share the same height variable. Touch, trackpad, mouse wheel and keyboard navigation use the document scroll position. Long content can expand beyond one screen. Reduced motion and very short windows use normal scrolling.
