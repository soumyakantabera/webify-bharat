# Plan: finish the Clear Navy redesign

Branch `redesign/clear`. It starts from the version the owner preferred (`21416f7`), not from the last one (`redesign/navy`), and brings over only the good parts. The public site changes only when a branch goes into `main`.

## Owner's decisions, 1 January 2027

1. Three parts current theme to one part colour, in serious, muted tones. Bright gold, coral, green and violet were tried and rejected.
2. WhatsApp buttons are green everywhere; other buttons are blue.
3. Slides in four places on the home page: under the headline, services, trades, working samples.
4. Say clearly that we do both consulting and implementation, customised, with a smooth rollout.
5. Home page and prototypes first, then a yes from the owner, then the other pages.

**Done:** colour system, buttons, home page, prototype screens. Phase 2 shared parts. Phase 3, services and pricing. Phase 4, industries and cities. Phase 5, marketing, strategy, integrations, solutions and systems. Phase 6, blog, company and filings. Phase 7 was built early. Phase 8, clean up and speed (waiting for the owner's yes). **Next:** phase 9, going live, only when the owner asks. Where a phase below says "navy or blue", the tile colours in `DESIGN.md` section 2 are allowed too.

## Where things stand

| Done in the starter | State |
|---|---|
| Fonts: Stack Sans Notch for headings, Sora for text, licences included | Done |
| Home page | Done, waiting for the owner's yes |
| Prototypes: restaurant, clinic, dealer, both sides of each | Done, every flow tested |
| Photo set: 40 photos in two sizes | In place, used on the home page only |
| Checks: `npm run check`, `check:prototypes`, `shots` | Done |
| Inner pages | Working and already in the new colours and fonts, but with older parts |

What `npm run check` finds after phase 2 on 123 pages: 0 errors, 0 failed files, 0 sideways scroll, 0 broken links, 5 kinds of box with a border (phone frames and keys inside sample views), no pale text on any page.

## How every phase works

1. Read `DESIGN.md`, then the phase.
2. Look at the pages as they are: `npm run build && npm run shots -- /page/`.
3. Change them. Words, prices and links stay as they are unless the phase says otherwise.
4. `npm run lint`, `npm run build`, `npm run check -- /page/`. Fix what it finds.
5. Take pictures again at 1440 and 390, look at them, and compare with the home page.
6. Commit as `Phase N: what changed`. Update `DESIGN.md` if a rule changed.
7. Stop, show the owner the pictures, and wait for a yes before the next phase.

Start a new session for each phase. It keeps the work focused and costs less.

---

## Phase 1: Check the starter and agree the look

**Goal.** The owner has seen the home page and the prototypes running and says yes, or says what to change, before 120 more pages follow.

1. `npm install`, `npx playwright install chromium`, `npm run build`.
2. `npm run check -- / /prototypes/` and `npm run check:prototypes`. Both must pass.
3. `npm run dev` and give the owner the address, `http://localhost:3000/webify-bharat`.
4. Ask for changes to the home page and make them. Update `DESIGN.md` so later phases follow.

**Done when** the owner has said yes to the home page on a computer and on a phone.

## Phase 2: Shared parts

**Goal.** Fix the parts that every inner page is built from, so most of the 60 borders disappear at once.

**Files.** `components/tiles/index.tsx`, `components/blocks/index.tsx`, `components/site/blocks.tsx`, `components/LogoChip.tsx`, `app/clear.css`.

1. `PageHero`: add an optional `photo` (an id from `lib/photos.ts`) on the right, 12px radius, and keep the view option. Never both. Move the breadcrumb off the headline: on `/pricing/business/` they collide.
2. Headline sizes from `DESIGN.md` section 3.
3. Tiles (`.sticker-card`, `.path-card`, `.block-tile`, `.job-card`): no border, quiet fill, one fact each. Icons big, navy and unboxed (owner, January 2027).
4. Accordions (`.faq-row`): open rows with lines, same as the home page's questions.
5. Chips and pills (`.logo-chip`, `.cost-chip`): plain text or a logo, no outline.
6. Notes (`.caveat-box`, `.price-note-box`, `.rvo`): quiet fill, no border, no side stripe.
7. Coloured tones (`tone-mehendi`, `peacock`, `haldi`, `marigold`, `rani`) become white, mist or navy.
8. Views on navy: raise second text to `#CFD9F0` or lighter so it passes 4.5:1.

**Done when** `npm run check` lists fewer than 15 kinds of bordered box and no pale text.

## Phase 2b: Working samples everywhere (done 1 January 2027, asked for by the owner)

Every still sample became a working one, the contact page writes the first message, each of the seven trade pages carries its own system, and city and marketing pages got the map and AI samples. `npm run smoke` was added.

## Phase 3: Services and pricing (done 1 January 2027)

Added at the owner's request: every kind of business on equal footing (`KindFinder`, 35 kinds), one set of form parts, and fuller layouts for `/pricing/`, the plan pages and `/how-we-work/`. `/how-we-build/`, `/work/`, `/services/*` and five old plan names are redirects, so they have no design.

**Pages.** `/what-we-do/`, `/how-we-work/`, `/how-we-build/`, `/work/`, `/pricing/` and 9 pages under it, 7 under `/services/`.

1. `/what-we-do/`: the three trade tiles are blue, green and navy. Make them photos with the trade's problem beside each, or one trade view as on the home page.
2. `/pricing/`: one comparison table with lines only, the suggested plan marked by a mist column. "Not included" stays readable.
3. Estimator: questions on white, the answer on one navy sheet with the plan, the monthly figure and the send button. Names keep their capitals (Google, Razorpay, WhatsApp).
4. Plan pages: photo in the header, limits as an open list, add-ons as rows.

**Done when** all prices match `lib/offers.ts` exactly and the estimator gives the same answers as before.

## Phase 4: Industries and cities (done)

Also added: a hotel sample for the map and AI answers, used on cities where tourism leads, and a city search.

**Pages.** 8 under `/industries/`, 34 under `/cities/`.

1. Each industry page: its photo in the header, its chart from `Trades.tsx` on a white sheet, headaches as an open list, the day as a timeline on navy.
2. The app commission steps are red boxes and the own-store panel is solid green. Redraw as one chart: what the app keeps against what you keep, from the same sample order.
3. The "near me" map lists two restaurants as the neighbours on every trade page, even real estate and factories. Give each trade fitting names.
4. Link each trade to its prototype: restaurants, healthcare and manufacturing have one.
5. Cities: the map, a plain list by region, and shop photos. Only Kolkata has its own street photo; never label a shop photo with another city's name.

**Done when** every industry page has one photo, one chart and one link to something that works.

## Phase 5: Marketing, strategy, integrations, solutions, systems (done 1 January 2027)

Also added: a finder that turns a problem into one piece of advice with its price, a six-month roadmap sample, a launch checklist, a chart of hours spent by hand, and the matching working system on eight part pages. The old red boxes are gone.

**Pages.** 6, 1, 1, 4 and 12.

1. Strategy is the longest page and has a solid blue band, yellow labels and three rows of price tiles. Cut it to: who it is for, one table of sessions and plans, what a roadmap looks like, questions.
2. Integrations has a solid green band with five tiles. Make it one open list: how we build it, when it suits you, rough cost.
3. Solutions: the before and after table on a solid blue band becomes two columns on a white sheet.
4. Marketing: keep the search, map and answer views; fix their pale text.
5. System pages: one real screen each. Take it from the matching prototype instead of drawing a new one.

**Done when** no section on these pages is filled with green, yellow, red or plain blue.

## Phase 6: Blog, company and filings (done 1 January 2027)

Also added: a "which filing do you need" finder, a papers checklist on each filing, and a working sample in every guide.

**Fees checked on 1 January 2027** from official pages as shown in search results, because the sites themselves could not be opened from here: GST ₹0, Udyam ₹0, IEC ₹500, UK £135 rule, EU €150 limit and the €3 EU customs duty since 1 July 2026. **Not confirmed on an official page:** ₹200 for changing an IEC, ₹0 for the yearly IEC update, £0 for UK VAT registration. Look at these by hand before going live.

**Pages.** 19 under `/blog/`, `/about/`, `/contact/`, `/faq/`, 7 under `/registrations/`, 3 legal pages.

1. Blog covers are an icon in a box on a gradient. Use `topicPhoto()` from `lib/photos.ts`.
2. The list under "All guides" is blank until you scroll to it. Remove `content-visibility` from the grid.
3. Articles: 680px column, 17px text, real tables, one photo.
4. About: photo of a working desk, what we hold to, the map, who you are dealing with.
5. Contact: WhatsApp first and large, the QR code beside it, then email and address. Nothing else.
6. `/registrations/charges/`: give it a proper page header. Its heading is pale on white today.
7. Filing fees: check each government fee against the official site before saying it is current.

**Done when** a stranger can find how to reach us from any page in one tap.

## Phase 7: Two more prototypes (done early, in phase 2b, with two extra)

**Goal.** Build the kirana store and the coaching centre from `PROTOTYPES.md`, sections 4 and 5.

1. Write `logic/kirana.ts` first, then its checks, then the screens. Same for `logic/coaching.ts`.
2. Five tabs no longer fit in a row on a phone: let them scroll, with the chosen one in view.
3. Load each system only when its tab is opened (`next/dynamic`), so the page stays light.
4. On the prototypes page, list only trades that do not have a working system yet.

**Done when** `npm run check:prototypes` covers all five and passes.

## Phase 8: Clean up and make it fast (built 2 January 2027, waiting for the owner's yes)

Also added at the owner's request: working samples on the pages that still lacked one: `/what-we-do/`, every plan page, `/industries/`, `/cities/` and `/registrations/charges/`.

**Result.** 31 stylesheets became 3, and the source went from 539 KB to about 280 KB. Every element on 80 pages at three widths was compared before and after. Lighthouse on a phone, run on a local copy of the site:

| Page | Speed | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 |
| `/prototypes/` | 100 | 100 | 100 | 100 |
| `/pricing/` | 99 | 100 | 100 | 100 |

Measure again on the live address after phase 9, because a real network differs.


1. There are 28 stylesheets and about 9,500 lines. Find rules that no page uses, remove them file by file, and compare pictures before and after each removal.
2. Merge what is left into `base.css`, `site.css` and `proto.css`.
3. Delete components nothing imports.
4. Rebuild the brand kit and share images with the new heading font: `scripts/brand/`. Keep the logo as it is.
5. Check at 320, 390, 768, 1024, 1440 and 1920. Use every page with a keyboard only, and with motion turned off.
6. Measure with Lighthouse on `/`, `/prototypes/`, `/pricing/`. Aim for 90 or more in each category on mobile; report the real numbers.

**Done when** `npm run check` shows zero in every row and the pictures have not changed.

## Phase 9: Go live

Only when the owner asks for it.

1. Owner's answers to the three questions below.
2. Pull request from `redesign/clear` to `main` with before and after pictures.
3. The owner merges. GitHub Pages publishes by itself.
4. Open the live site, run through the home page, one prototype and one WhatsApp button.

---

## Questions only the owner can answer

1. Is "We're new, so you won't find client stories here yet" fine to say in public?
2. Do the eight prototypes listed under "Or ask for one closer to your trade" exist? Three work on the site. If the others don't exist, the heading should say "Tell us your trade" and stop listing them.
3. Has the logo been checked against registered trademarks? Do this before printing anything.
