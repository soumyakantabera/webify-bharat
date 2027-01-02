# Design rules: Clear Navy, with serious colour

Read this before changing anything visual. If the code and this file disagree, fix one of them in the same commit. The home page (`/`) and `/prototypes` are finished examples of every rule here. When unsure, open them and match them.

**Who it is for.** Owners of shops, restaurants, clinics, coaching centres, factories and export houses in India, mostly on phones. They are deciding whether to trust us with their orders and money.

**What it should feel like.** Calm business software from a company that has done this before. Light pages, large clear headings, real photos, and real screens with real numbers in them.

## 1. Seven principles

1. **Light first.** White and mist pages. Navy is for the page header and one process section. A page is never mostly dark.
2. **Three parts theme, one part colour.** White, mist, navy and blue fill about three quarters of a page. The other quarter is deep and muted: teal, indigo, steel and slate, on tiles, slides, tabs and prototypes. Section backgrounds stay white, mist or navy. Never yellow, orange, red, lime or bright purple as a surface: the owner rejected them as not serious.
3. **One surface per thing.** No box inside a box, no frame around a frame, no border around a tile or slab. Fill and space hold things together.
4. **Lists stay open.** A comparison or a list is rows with thin lines between them, not a grid of boxes.
5. **Icons are big, thick and plain.** Line drawings, stroke 2.2 or more, 42px on a small tile and 64px on a coloured one. White on navy and colour, navy on white. Never in their own colour, never in a box: they sit straight on the tile.
6. **Glass only where something is behind it.** Blur belongs over a photo, a screen or a page that scrolls under it.
7. **Show the real thing.** A working screen with a plausible day in it, labelled "Sample data". Never grey bars, stock phrases or invented results.

## 2. Colour

| Name | Hex | Use |
|---|---|---|
| Ink | `#0E1628` | Headings and text |
| Second ink | `#46536E` | Supporting text |
| Navy | `#0F1C3F` | Dark surfaces, chosen plan, footer `#0B1430` |
| Navy, raised | `#16254D` | Rail in an owner's screen |
| Blue | `#1F45C9` | Main action, links, main data series. Hover `#1A3BAE` |
| Mist | `#F1F4FA` | Every second section, sheets on white |
| White | `#FFFFFF` | Pages, sheets on mist |
| Line | `#E3E8F1` | Lines between rows |

Tile colours. Use the `hue-*` classes in `app/site.css`; never write the hex in a component. Values follow the muted steps used by finance and enterprise design systems (Razorpay Blade, IBM Carbon).

| Class | Hex | Service | Trade |
|---|---|---|---|
| `hue-blue` | `#1F45C9` | Website | Coaching, dealer portal |
| `hue-teal` | `#1D5F63` | Orders and payments, implementation | Retail, the clinic prototype |
| `hue-indigo` | `#3C3A85` | Business system, consulting | Restaurants |
| `hue-steel` | `#24527A` | Marketing | Clinics |
| `hue-slate` | `#34435F` | | Manufacturers, exporters |

Two neighbours never share a colour. White text on all of them passes 4.5:1.

Data colours, always with a word or a shape beside them:

| Meaning | On white | On navy |
|---|---|---|
| Main series | `#1F45C9` | `#8FA5F5` |
| Paid, done, second series | text `#1B6B52`, bars `#2A7377` | `#7FBFC1` |
| Waiting, due, third series | text `#6E4F0E`, bars `#A98237` | `#CDB07A` |
| Cost, late, problem | `#97392B` | `#D98E80` |
| Everything else | `#33446F` | `#C6D1EE` |

Gradients: one soft light from a corner, in the same colour, in a page header, a navy section or a coloured tile. Never on a button, chip, card or heading.

## 3. Type

- **Headings: Stack Sans Notch**, 600. `app/fonts/stack-sans-notch.woff2`, SIL OFL. It has its own ₹.
- **Text, tables, buttons, charts: Sora**, 400, 500 and 600. ₹ comes from `sora-rupee.woff2`.
- Use `var(--font-display)` and `var(--font-body)`. Never name a font in a component.

| Role | Font | Size | Line | Tracking |
|---|---|---|---|---|
| Home headline | Notch | `clamp(38px, 5.5vw, 78px)` | 1.05 | -0.03em |
| Page headline | Notch | `clamp(33px, 4.4vw, 62px)` | 1.08 | -0.03em |
| Closing headline | Notch | `clamp(33px, 4.8vw, 68px)` | 1.07 | -0.03em |
| Section heading | Notch | `clamp(29px, 3.4vw, 48px)` | 1.14 | -0.025em |
| Tile or screen title | Notch | 20 to 26px | 1.25 | -0.02em |
| Key figure, price | Notch | 24 to 33px | 1.25 | -0.02em |
| Lead | Sora | 17px | 1.6 | -0.005em |
| Text | Sora | 16px | 1.6 | -0.005em |
| Table, screen | Sora | 14 to 15px | 1.5 | -0.01em |
| Smallest allowed | Sora | 12.5px, inside sample screens only | 1.3 | 0 |

- The notches are the personality. Keep them to headings: body text, buttons and table cells in Notch are hard to read.
- Sentence case. No all-caps, no small label above a heading, no single coloured word in a headline.
- Lines stay under 70 characters. Headings use `text-wrap: balance`.
- Numbers in tables, prices and charts use `tabular-nums`. Money is `₹1,56,000`; on an axis `₹20K`.

## 4. Space and shape

- Container 1312px, side padding `clamp(16px, 4.5vw, 64px)`.
- Section padding `clamp(60px, 7.5vw, 112px)`. Space separates sections; lines do not.
- Radius: button and field 8px, sheet, tile, photo and screen 12px. Nothing rounder, except a phone's own corners.
- Gap inside a set of tiles 12 to 14px.
- Left-aligned. The lead sits to the right of the heading from 960px.
- Breakpoints 480, 600, 760, 960, 1140. No sideways scroll from 320px.
- No shadows of any kind.

## 5. Page shape

1. **Header bar**: white, 94% with blur, words only, one blue button.
2. **Page header**: navy with one blue light top right. Headline, one sentence, one button. On the right a photo or a working view, never both.
3. **Sections** alternate white and mist. One navy section at most, and only for a sequence.
4. **Closing band**: blue, one photo fading into it, one white button.
5. **Footer**: navy, plain columns.

A section has one idea and one graphic. If two sections look the same, one of them should be a list.

## 6. Parts

| Part | Rule | Made by |
|---|---|---|
| Sheet (slab) | One chart or screen on one sheet. White on mist, mist on white. Padding 20 to 34px. Title left, "Sample data" right | `.vw`, `.nx-view` |
| Slides | One coloured slide at a time, arrows, and tabs or dots. Swipe on a phone. Never move by themselves | `Slides.tsx` |
| Service tile or slide | Its colour, 64px white icon, name, one line, price, then the real screen | `Scenes.tsx` |
| Tile on an inner page | No border. Mist on a white section, white on a mist one, set once by `--tile`. Navy 42px icon | `site.css` |
| Trade, goal and marketing tiles | Their own deep colour with a 54px white icon and white words | `site.css`, `hue-*` |
| Header photo | `photo="IMG-…"` on `PageHero`, 4:3, 12px radius. Ignored when the header has a working view | `tiles/index.tsx` |
| Advise and build | Two coloured tiles, a short ticked list, one white button | `Advise.tsx` |
| Glass card | Navy at 80% with blur, white text, overlapping a screen or photo | `.sc-card`, `.pt-toast` |
| Trade slide | Its colour, photo, problem and three answers, chart on a white sheet | `Trades.tsx` |
| Steps | White 42px icons on navy, title, one line. Only for a real sequence | `Steps` |
| Plans | Four white tiles, the suggested one navy. Never more than one navy | `Plans` |
| Open list | Rows with lines between | `GapList`, `Owns`, `Faq` |
| Photo | 12px radius, no caption overlay unless it is a glass card | `Photo.tsx` |
| Tool logos | One band on every page, each logo in its own colours at one height, sliding right to left like a share market ticker. It stops on hover and with the pause button; with reduced motion it is a still list. List in `CONNECTED`, `lib/logos.ts`. Never call them partners | `ToolBand.tsx` |
| Field | White, 48px, 1px `#8894AA`, 3px blue outline on focus. The one place a border is allowed | |

**Buttons.** WhatsApp: deep green `#147A47`, white text, the WhatsApp icon, on every ground, and the only green button. Everything else is blue. On a coloured tile: white with navy text and an arrow (`hue-btn`). 48 to 54px, flat.

**Tabs.** Filled blocks, 8px radius. The chosen one takes its full colour, the rest its pale tint. On navy the rest are raised navy.

**Status.** A dot and a word: filled green for done, open ochre ring for waiting, brick square for a problem.

**Forms.** Every form is built from `components/form` (look in `app/site.css`): big choice tiles with a 34px icon and a tick, a stepper with minus and plus for numbers, 58px fields with the unit or icon inside, and a searchable picker for the kind of business that also accepts anything typed. Questions on the left on white, one navy answer on the right that changes while the visitor answers and ends in the WhatsApp button. A long form is split into short numbered steps. Never a bare checkbox list, never a native dropdown.

**Every kind of business.** No trade comes first. `lib/kinds.ts` lists them in alphabetical order, each with its problem, three things we would build, a plan and the closest working system. `KindFinder` shows them on the home page, services and industries. New kinds go there.

**A working sample on every page that sells or explains a system.** If the page is about something a visitor could use, let them use it there, on a navy band, with one line saying what to try. Several samples go in one set of tabs (`SampleTabs.tsx`). Pages that only inform (policies, questions) need none.

**Price lists and groups of facts.** Tabs (`Tabs.tsx`) instead of folded rows, coloured tiles (`.tl`, `.ow`, `.hw` in `app/site.css`) for two or three parts of one idea. On a phone the plan table shows one plan at a time.

**Industry pages.** Same order on every trade: photo in the header, the morning screen with its chart on the trade's colour (`TradePanel`), the working system on navy, headaches as an open list with a big icon, the day on navy, the parts it starts with, what you keep (`KeepOrder` for apps that take a cut, `KeepEnquiry` for listings that charge per lead), the map and the AI answer side by side, questions. In those two charts blue is what stays with the owner, steel is new people, brick is what the other side takes, bronze is the payment fee. The visitor puts in their own rates; the starting numbers are called examples.

**City pages.** The map in the header, a shop photo beside coloured trade tiles, then the same chart and samples. Only Kolkata's photo has a place in its caption; no other photo is given a city's name. The hub lists cities as plain links by region with a search box, never as cards.

**Coloured link tiles.** `LinkTiles` (`components/site/Tiles.tsx`, `.ln`) for four, five or seven links of equal weight: 54px white icon, name, one line, price. On a phone the icon moves to the left. Used for marketing services and growth moves.

**Marketing pages.** Five services as link tiles, then one navy section with four samples behind tabs, each beside three plain lines. A service page: reasons as an open list beside one coloured tile with what we do and the price, the month as steps, the report, the other four services.

**Strategy.** The visitor says what is wrong (`AdviceFinder`) and sees one offer with its price. Then the roadmap sample (`RoadmapView`), then every price in three tabs. Never rows of price cards.

**Integrations.** Ways to build and tools by job are open lists with a 46px icon. What we do and what the vendor bills are two coloured tiles.

**Part pages (`/systems/`).** Four coloured tiles for four kinds of business, each leading to its working system; the whole sample system where the part does most of the work; then the cost: `KeepOrder` for the store, `KeepEnquiry` for the site, `KeepTime` (hours by hand in steel, what runs by itself in blue) for payments, chat, reports and invoices. Brick is never used for a full-width bar.

**Before and after.** One table, today on the plain side, the system on one teal column (`DayTable`). On a phone each hour becomes its own pair.

**Kinds of business behind tabs.** `TradeMoves` shows all eight in alphabetical order with a chart, a list and a link to the working system. Never a shortlist of favourites.

**Working samples.** A sample screen is never still. It has one hint line (`<Try>`), and every button changes something. Trade pages carry their full system right under the header. Inside the systems three parts stay white; the fourth is one deep colour per page (title band, menu button), solid figure tiles and initials. Bronze is waiting, brick is late.

**Logos of the sample businesses.** Every sample business has a logo drawn from its trade (`components/proto/ShopMark.tsx`): plate and cutlery, basket, tooth, book, valve, weave, flats. Icon rules apply: big, thick lines, one plain colour, no box. It sits in the customer app's header and at the top of the owner's menu. A new sample business needs one.

**Phone header.** The WhatsApp button shows its logo. Under 390px wide only the logo stays, with the label kept for screen readers.

**Sizes the smoke test holds us to.** Text 12.5px or larger, buttons and menu links 40px or taller on phones, nothing wider than the screen at 360px.

### Guides, company pages and filings

- **Guide card** (`BlogCard`): photo from `postPhoto()`, title, one line, then topic and reading time. `tile` puts the words on the topic's deep colour (`hue` in `lib/blog-categories.ts`); only the four guides we lead with use it. Never an icon on a gradient. Never hide a list until it is scrolled to.
- **Article** (`.ar`): navy header with the photo, contents that stay in view on a wide screen, one 680px column at 17px, "In short" in the topic's colour, real tables that open into rows on phones, and one working sample from `POST_SAMPLE`. A new guide needs its own line there.
- **Policies** (`LegalDoc`): the same column, with four points in plain words above it.
- **Contact**: WhatsApp button first. The QR code sits beside it on a computer and is hidden on a phone.
- **Questions** (`FaqExplorer`): one topic at a time beside the topic names; search looks through every topic.
- **Filings**: our fee and the government fee are always two separate numbers. `FilingFinder` and `PaperList` write the WhatsApp message.
- A picture inside a coloured tile needs its own wrapper: the photo loader repaints the picture's parent while it loads.

## 7. Charts

1. Choose the form from the question. Compare amounts: bars. Over time: line. Where it goes: flow (`Flow.tsx`, d3-sankey). Who and when: dot timeline. Stage by stage: cells or a board. Where: the India map.
2. The chart lies straight on its sheet.
3. Bars at most 28px wide, 4px rounded ends, 2px gaps in a stack. Lines 2.5px. Five grid lines at most.
4. Colour follows meaning (section 2), never rank. Two or more series have a key.
5. Labels are HTML, 13px or more, in ink, never in the series colour.
6. Totals must add up. If a chart says ₹1,86,000, its parts come to ₹1,86,000.
7. Hover or tap shows the exact value, and the same value is in the accessible name.

## 8. Photos

Use `components/site/Photo.tsx` with an id from `lib/photos.ts`. Never `public/images/real`: an old logo and invented brands are painted into those.

- They show kinds of business, not clients. No caption or alt text may suggest otherwise.
- Use each photo once per page, and prefer one that matches the trade.
- Good places: page header, trade view, service and prototype lists, blog covers, closing band.
- Text over a photo needs a navy or blue fade behind it and 4.5:1 at the lightest point.

## 9. Motion

- Motion answers an action: an order arrives, a sheet rises, a figure rolls (NumberFlow), a tab line grows. 160 to 500ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- On scroll, one thing only: a chart draws once when it first appears.
- No fade-up on every section, nothing that loops, bounces, floats or glows.
- The one exception is the tool logo ticker, asked for by the owner. Nothing else moves by itself.
- `prefers-reduced-motion` shows everything in its final state.

## 10. Words

- Name things the way an owner would: "customer list", not "CRM data". Say what happens: "Chat on WhatsApp".
- Short sentences. No "unlock", "seamless", "empower", "solution", "one-stop".
- No em dashes, no middle dots between items. Use a comma or a new line.
- We sell consulting and implementation, customised, with a smooth rollout. Say it through what we do; "best ever" and other claims we cannot prove stay out.
- Never invent a number, client, review or award. We are new, and we say so.
- Example businesses come from `lib/examples.ts`. Errors say what happened and what to do.

## 11. Accessibility

Text 4.5:1, large text and icons 3:1. Touch targets 44px. Colour never carries meaning alone. One `h1`, headings in order. Everything works by keyboard with a visible focus. Live changes are announced with `aria-live`.

## 12. Never

These were tried and rejected by the owner:

- Stripes, slanted bands, line or grid textures.
- Two rectangles for one icon, or an icon in a tinted box.
- Borders or glowing edges around tiles and slabs.
- Bright or playful colour: gold, coral, lime, vivid green or purple, and big brown, red or yellow slabs.
- A navy square with an icon beside every heading.
- Every list turned into boxes.
- Childish drawings, mascots, cartoon people, blobs.
- Hinglish lines.

And these mark a page as machine-made: three equal cards with an icon, title and line; the same radius and shadow on everything; gradient text; a number with a small label under it as a headline; "Trusted by" without names; emoji as icons.

## 13. Where it lives

| What | File |
|---|---|
| Ground rules, header, footer, charts | `app/base.css` |
| The seven sample systems | `app/proto.css`, `components/proto/` |
| Inner pages, working samples, forms, then colour as the last part | `app/site.css` |
| Fonts | `app/fonts.ts`, `app/fonts/` |
| Home sections | `components/site/` |
| Page header, tiles on inner pages | `components/tiles/index.tsx` |
| Photos | `lib/photos.ts` |
| Checks | `scripts/checks/` |
