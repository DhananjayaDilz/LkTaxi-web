/**
 * One-off image optimiser: generates the responsive / modern-format variants
 * referenced by the site (hero, logo, review photos, vehicle selector icons).
 *
 * Generated files are committed, so this is NOT part of `npm run build`.
 * Re-run it only when a source image changes:
 *
 *   npm install --no-save sharp && node scripts/optimize-responsive-images.mjs [filter]
 *
 * `filter` (optional) only regenerates outputs whose path contains it, e.g. `-640w`.
 */
import sharp from "sharp";
import { stat } from "node:fs/promises";

const kb = async (f) => `${((await stat(f)).size / 1024).toFixed(1)} KiB`;
const jobs = [];
const out = (src, dest, pipeline) => jobs.push({ src, dest, pipeline });

// 1. Hero (LCP image). It sits under a 55–85% dark overlay, so it tolerates
//    stronger compression than a normal photo with no visible difference.
for (const variant of ["mobile", "desktop"]) {
  const src = `src/assets/hero-${variant}.jpg`;
  out(src, `src/assets/hero-${variant}.avif`, (s) => s.avif({ quality: 45, effort: 6 }));
  out(src, `src/assets/hero-${variant}.webp`, (s) => s.webp({ quality: 62, effort: 6 }));
}

// 2. Logo: the 500x500 original is shown at 48–56px. 112px covers 2x DPR.
out("public/lktaxi-sri-lanka-taxi-booking-logo.webp", "public/lktaxi-logo-112.webp", (s) =>
  s.resize(112, 112).webp({ quality: 85, effort: 6 })
);

// 3. Review photos: responsive widths + a tiny square avatar for the hero badge.
const reviews = [
  "tourist-couple-sri-lanka-taxi-review",
  "family-sri-lanka-airport-transfer-review",
  "friends-yala-safari-jeep-tour-review",
  "solo-traveler-sri-lanka-private-taxi-review",
];
for (const name of reviews) {
  const src = `public/${name}.webp`;
  for (const w of [400, 800]) {
    out(src, `public/${name}-${w}w.webp`, (s) => s.resize({ width: w }).webp({ quality: 72, effort: 6 }));
  }
  out(src, `public/${name}-avatar.webp`, (s) =>
    s.resize(64, 64, { fit: "cover", position: "attention" }).webp({ quality: 75 })
  );
}

// 4. December offer card: shown at most 520px wide.
const offer = "public/lk-taxi-sri-lanka-private-tour-airport-pickup-december-offer";
for (const w of [520, 780]) {
  out(`${offer}.webp`, `${offer}-${w}w.webp`, (s) => s.resize({ width: w }).webp({ quality: 75, effort: 6 }));
}

// 5. Vehicle selector icons: displayed ~50 CSS px wide. 160px covers 3x DPR.
for (const name of [
  "suzuki-wagon-r-taxi-icon",
  "toyota-sedan-taxi-icon",
  "honda-mini-van-taxi-icon",
  "kdh-flat-roof-taxi-icon",
  "kdh-high-roof-taxi-icon",
]) {
  out(`src/assets/${name}.webp`, `src/assets/${name}-160.webp`, (s) =>
    s.resize({ width: 160 }).webp({ quality: 82, effort: 6, alphaQuality: 90 })
  );
}

// 6. About-section collage: 1280–1600px photos shown in ~280px (55% of a 512px) cards.
for (const name of [
  "lktaxi-sri-lanka-private-driver-tour-guide",
  "lktaxi-comfortable-taxi-service-sri-lanka",
  "Airport-pickup",
]) {
  out(`public/${name}.webp`, `public/${name}-640w.webp`, (s) => s.resize({ width: 640 }).webp({ quality: 72, effort: 6 }));
}

// 7. Cruise package cards (home page + cruise hub): a 16:10 box (object-cover, centred), at
//    most ~640px wide, so pre-crop to exactly what is visible.
for (const name of ["yala-lephord", "safari-jeep-jala", "yala-taxi"]) {
  out(`public/${name}.webp`, `public/${name}-640w.webp`, (s) =>
    s.resize(640, 400, { fit: "cover", position: "centre" }).webp({ quality: 72, effort: 6 })
  );
}

// 8. Safari section background: sits under an ~88% opaque dark overlay, so it is barely
//    visible; a small, heavily compressed version is visually identical.
out("src/assets/yala-national-park-safari-jeep-tour.webp", "src/assets/yala-national-park-safari-jeep-tour-bg.webp", (s) =>
  s.resize({ width: 1280 }).webp({ quality: 45, effort: 6 })
);

const only = process.argv[2]; // optional: only regenerate outputs whose path contains this string
for (const { src, dest, pipeline } of jobs.filter((j) => !only || j.dest.includes(only))) {
  await pipeline(sharp(src)).toFile(dest);
  console.log(`${dest.padEnd(78)} ${(await kb(src)).padStart(10)} -> ${await kb(dest)}`);
}
