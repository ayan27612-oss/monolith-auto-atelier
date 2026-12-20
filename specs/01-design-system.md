# Design System — Monolith Auto Atelier (`monolith-auto-atelier`)

_Built fresh for this client from `specs/01-client-dossier.json`, `intake/raw-notes.md`, and the uploaded media in `intake/media/` (visually inspected). Site type: `landing-page` · Mode: `demo` (Concept Showcase Build, Austin, TX)._

## 0. Autonomous Media Placement (decided from `media-manifest.json` + visual inspection)

| Uploaded file | What it actually shows | Placement on page | Public path |
|---|---|---|---|
| `1000026975.webp` | Transparent Monolith Auto Atelier brand mark (hexagonal "M" + wordmark), `hasTransparency: true`, suggestedRole `logo` | **Logo** — `<header>` (h-9, next to a small MONOLITH wordmark) and `<footer>`; never stretched, `object-contain` | `/images/logo.webp` |
| `1000026970.webp` | Wide dark studio bay, grey coupe under hexagonal light ceiling, landscape hero-candidate | **Hero visual** — full-bleed hero background image under a dark readability scrim. Not repeated in any gallery. | `/images/hero-studio.webp` |
| `1000026971.webp` | Portrait photo of a specialist inspecting a dark car's paint with a handheld light (identity not independently verified — captioned generically, never named as a specific person) | **Process step 1** ("panel-by-panel readings") side image, `object-top` so the head is never cropped | `/images/paint-inspection.webp` |
| `1000026973.webp` | Close-up of gloved hands applying clear PPF film with a squeegee on a black fender | **PPF feature card** in the Packages section (wrapped-edge precision application) | `/images/ppf-install.webp` |
| `1000026972.webp` | Macro water beading on deep-blue ceramic-coated paint | **Ceramic coating card / proof image** in the Packages section | `/images/ceramic-beading.webp` |
| `1000026974.mp4` (+ `1000026974-poster.webp`) | Landscape (1280×720) video: slow gloss reflections sweeping a black sedan under studio lights; dominant colors near-black | **Wide featured showcase block** ("Gloss, checked under the lights") after Packages/Process — 1 video only (cap is 2), `autoplay muted loop playsinline preload="metadata"` + valid `poster`; `rounded-3xl/4xl`, `aspect-video`. Never stretched as a portrait reel (it is landscape), never used for `og:image`. | `/images/gloss-showcase.mp4`, poster `/images/gloss-showcase-poster.webp` |
| `og-image.jpg` (auto-generated in `intake/media/`) | PPF install close-up, landscape | **`og:image` / Twitter card only** (leads the WhatsApp share preview); static image, never a video frame | `/images/og-image.jpg` |

- No hero photo is duplicated inside a gallery; there is no padded gallery grid — distinct photos are distributed across Hero, Packages, Process, and the video showcase.
- `dominantColors` signal (near-blacks `#181B1F`, `#0C0C0C`, deep blues `#364258`/`#4E5869`, warm neutrals `#79746F`) confirms the obsidian + warm-signal-amber direction derived from the studio's own hex-light photography.
- Portrait-crop rule: the only human photo (`paint-inspection`) uses `object-top`.

## 1. Business feel & trust signal

Dark obsidian architectural aesthetic, razor-sharp typography, high-contrast studio lighting, luxury automotive minimalism (the client's stated visual direction). Trust is proven with precision, not volume: digital paint-thickness readings panel by panel, wrapped edges "tucked invisibly" (Marcus R.), a spotless climate-controlled bay, a 24-hour infrared cure, and a final light-tunnel inspection. Appointment-only (Tue–Sat) says scarcity and care — the page is a single funnel to one action: a booking inquiry.

## 2. Bespoke palette (WCAG AA-minded: bone/steel body text on obsidian ≥ 4.5:1; signal buttons use obsidian text ≥ 4.5:1)

| Token | Hex | Role |
|---|---|---|
| `obsidian` | `#0A0C0E` | Page canvas (matches the studio bay + logo field) |
| `graphite` | `#121519` | Elevated sections |
| `panel` | `#1A1F24` | Cards / raised surfaces |
| `bone` | `#F4F4EF` | Primary text on dark |
| `steel` | `#B9BFC6` | Muted body text on dark |
| `signal` | `#E8A33D` | CTA accent — the warm cove-lighting tone in the client's own studio photo; obsidian text on it |
| `signaldeep` | `#C9821F` | Signal hover |
| `line` | `#2B3138` | Hairline borders on dark |
| `paper` | `#ECECE4` | Light editorial band (reviews) for rhythm/contrast |
| `ink` | `#101315` | Text on paper |

## 3. Typography pairing (all `@fontsource/*`, local — zero external font requests)

- **Display:** `@fontsource/jost` 500/600/700, uppercase with wide tracking for eyebrows/headlines — geometric, architectural letterforms echoing the hexagonal logo mark.
- **Body:** `@fontsource/inter` 400/500/600/700 — neutral, highly legible UI/body face.
- **Numbers:** `@fontsource/jetbrains-mono` 500/700 with `tabular-nums` for prices, hours, and process step numbers (01–04).

## 4. Layout flow (`landing-page`: zero distracting top nav → hero + single primary CTA → benefit/fact breakdown → real review proof → offer/process → FAQ → closing CTA)

1. **Header** (fixed, 64px): logo + wordmark left; `Call` (text link, ≥44px) and filled `Book` (WhatsApp) right. No nav menu — landing-page discipline.
2. **Hero:** full-bleed `hero-studio.webp` under a left-to-right obsidian scrim; eyebrow (category · Austin · by appointment), H1 "Paint protection that disappears. Gloss that doesn't.", grounded subcopy, primary WhatsApp booking CTA + secondary Call CTA (both ≥44px), mono price strip (`$850+ correction · $2,100+ track pack · $5,500+ full-body`).
3. **Fact bar:** 10-year manufacturer PPF warranty · climate-controlled dust-free bay · digital paint depth reports · enclosed vehicle drop-off (SVG icons, no invented claims).
4. **Packages:** PPF featured card with `ppf-install.webp`, then the five dossier services as editorial rows/cards with mono starting prices (Wheel & Brake Caliper shows no price — "Price on request"); ceramic card carries `ceramic-beading.webp`.
5. **Process:** numbered 01–04 (verbatim intake steps) beside `paint-inspection.webp` (`object-top`).
6. **Video showcase:** `gloss-showcase.mp4` in a wide rounded `aspect-video` frame with poster, paired with light-tunnel/infrared-cure copy.
7. **Reviews (paper band):** Marcus R. + David K. verbatim — no star aggregate, no rating is claimed anywhere (none was provided).
8. **FAQ:** appointment-only booking, warranty, drop-off, and unpriced wheel service — answers strictly from intake facts.
9. **Visit / closing CTA:** address (4120 S Congress Ave, Suite 104, Austin, TX 78745), hours Tue–Sat 9:00 AM–6:00 PM by appointment, phone/email, Call + WhatsApp buttons.
10. **Footer:** logo, address/hours, © line — with `pb` clearance so the sticky bar never covers it.
11. **Sticky mobile bottom bar** (`md:hidden`, 64px): `Call` + `Book on WhatsApp`, thumb-friendly ≥44px targets.

## 5. OG / WhatsApp share card

`og:title`, `og:description`, `og:type=website`, `og:url` (canonical), `og:image=/images/og-image.jpg`, Twitter `summary_large_image` — static PPF close-up, never the video.

## 6. Engineering non-negotiables

- Semantic `<header>/<main>/<footer>`, single `<h1>`; unique title/description/canonical; Schema.org `AutoBodyShop` JSON-LD using only dossier facts (no `aggregateRating` — rating/review-count were not provided; `priceRange` omitted).
- Content-data separation: ALL copy lives in `src/data/client-content.ts`; `.astro` files only render it.
- Zero outbound requests in demo: local fonts/images/video only; CSP in `public/_headers` allows only `'self'` (no Maps embed, no form backend, no analytics in the manifest integrations).
- Zero horizontal overflow at 375/768/1440; `object-top` on the portrait inspection photo; no duplicated hero in a gallery; footer clearance above the sticky mobile bar; no `break-all`, no placeholder/lorem copy anywhere.
