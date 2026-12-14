# Source verification

- 28 original public UI/style/data files are textually unchanged (ignoring line endings).
- 6 files changed only to local image URLs.
- Root bootstrap and shared image-renderer were adapted for Vite and local assets.
- Original PNG files recovered: 0 of 23.
- Four dependency-free tests passed. Full dependency install, browser build and database integration remain unverified.

## Image-path-only files
- src/components/home/FilmReel.jsx
- src/components/home/WhyUs.jsx
- src/lib/galleryData.js
- src/lib/servicesData.js
- src/lib/siteConfig.js
- src/routes/about.jsx
