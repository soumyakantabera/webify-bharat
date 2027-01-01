# Webify Bharat design system: Navy Glass

The rules for every page, chart, sample screen and share image on this site. If code and this file disagree, fix one of them in the same commit.

**Who it is for.** Owners of shops, restaurants, clinics, coaching centres, factories and export houses in India, mostly on phones. They are deciding whether to trust us with their orders and money.

**What it should feel like.** A bank's business dashboard, not an app advert: deep navy, white paper, large plain type, real photographs, and charts on sheets of dark coloured glass. Colourful because each subject has its own colour, serious because there are only five and each one means something.

Contents: 1 Principles · 2 Colour · 3 Type · 4 Grounds · 5 Glass · 6 Slabs · 7 Tiles · 8 Icons · 9 Charts and graphics · 10 Controls · 11 Header and footer · 12 Prototypes · 13 Motion · 14 Layout · 15 Accessibility and speed · 16 Words · 17 Do not · 18 Where it lives · 19 Checklist · 20 Research · 21 Photos

---

## 1. Principles

1. **A graphic gets a slab. A fact gets a tile.** A chart never goes in a tile, and a single sentence never gets a slab. The size difference tells people what to study and what to skim.
2. **One surface per thing.** No box inside a box, no frame around a frame, no border to hold a tile together. Fill and space do that work.
3. **Colour names the subject.** Green is money that has arrived, wherever it appears. A colour never changes meaning to balance a layout.
4. **Icons are white line drawings.** One colour, no second layer, no tint.
5. **Glass sits on something real.** Blur is for a surface that overlaps a photo or a screen. On a plain page, glass is just grey, so use a solid sheet.
6. **Real content only.** Screens show a plausible working day with sample names from `lib/examples.ts`, labelled "Sample data". No grey bars, no lorem ipsum, no invented results.
7. **Motion explains or confirms.** Glass clears to show a chart; an order travels from phone to kitchen. Nothing moves to look busy.

## 2. Colour

Five hues. Each has a surface for text, a deeper sheet for charts, and a second text colour.

| Hue | Job | Text surface `--h` | Chart sheet `--a` to `--b` | Second text `--on` |
|---|---|---|---|---|
| Blue | Website, orders, messages, the main action | `#1F45C9` | `#17337F` to `#10265F` | `#C9D6FF` |
| Green | Money received, ownership, done | `#1B6B52` | `#0F4536` to `#0B3328` | `#BFE8D7` |
| Navy | Systems, books, data, our process | `#22356F` | `#16254D` to `#0D1733` | `#CCD7F2` |
| Ochre | Price, marketing, waiting, due | `#855E00` | `#4A3500` to `#362600` | `#FBEED0` |
| Brick | Cost, loss, problems | `#A93626` | `#5E1D13` to `#43140D` | `#FBD3CB` |

- Apply a hue with one class: `h-blue`, `h-green`, `h-navy`, `h-ochre`, `h-brick`. Every component reads the variables it sets.
- White text is at least 4.5:1 on every `--h`, `--a` and `--b`.
- Neutrals: ink `#0E1628`, second ink `#46536E`, white `#FFFFFF`, mist `#F4F6FA`, quiet `#EEF2F8`, icon plate `#16254D`.
- The `--a` to `--b` step is so small that it reads as one colour. It is light falling on a sheet, not a gradient effect.

### Which hue goes where

| Subject | Hue |
|---|---|
| Website, search, enquiries, orders, WhatsApp, next steps | Blue |
| Payments, bookings paid, what the customer owns, growth | Green |
| Business system, books, staff, data, questions, company facts | Navy |
| Prices, plans, marketing, documents and filings | Ochre |
| App commission, problems, what it costs to do nothing | Brick |

One slab, one hue. Neighbouring slabs should not share a hue unless they are the same subject.

### Chart series

`--s1` to `--s5`: blue, green, ochre, brick, pale ink, assigned by meaning and never by rank. Both sets are checked for colour-blind separation, and the set for slabs is at least 3:1 on all five chart sheets.

| | s1 | s2 | s3 | s4 | s5 |
|---|---|---|---|---|---|
| On a slab | `#6F8CF7` | `#35B07E` | `#D2A02A` | `#E0644F` | `#C6D1EE` |
| On white (sample screens) | `#1F45C9` | `#1E8560` | `#C08A00` | `#B23A2A` | `#33446F` |

## 3. Type

**Sora everywhere**: headings, text, tables, buttons, charts, the logo, share images and print. One file, self-hosted (`app/fonts/sora.woff2`, SIL OFL 1.1). Sora has no rupee sign, so `sora-rupee.woff2` adds one drawn to the same cap height and bar thickness (`scripts/brand/build_rupee.py`).

Sora is wide, with a large x-height. It needs tight tracking and it looks heavy above 600, so headings get their presence from size, not weight.

| Role | Size | Line | Tracking | Weight |
|---|---|---|---|---|
| Home headline | `clamp(38px, 5.2vw, 74px)` | 1.04 | -0.05em | 500 |
| Page headline | `clamp(32px, 4.1vw, 58px)` | 1.08 | -0.045em | 500 |
| Closing headline | `clamp(30px, 4.2vw, 60px)` | 1.06 | -0.05em | 500 |
| Section heading | `clamp(27px, 3.1vw, 45px)` | 1.12 | -0.045em | 500 |
| Slab title | 20 to 26px | 1.25 | -0.035em | 500 |
| Tile title | 18 to 21px | 1.3 | -0.025em | 500 or 600 |
| Key figure | 26 to 52px | 1.1 | -0.05em | 500 |
| Lead | 17px | 1.6 | -0.01em | 400 |
| Text | 16px | 1.6 | -0.005em | 400 |
| Table, screen | 14 to 15px | 1.45 | 0 | 400 and 600 |
| Smallest | 12.5px, inside sample screens only | 1.4 | 0 | 400 or 500 |

- Figures in tables, prices and charts use `tabular-nums`.
- Lines of text stay under 70 characters.
- Sentence case. No all-caps labels, no small label above a heading, no single coloured word in a headline.

## 4. Grounds

Flat and quiet. Three kinds.

| Ground | Use | Made from |
|---|---|---|
| White | Every second section | `#FFFFFF` |
| Mist | The sections between | `#F4F6FA` |
| Navy | Page headers, one process section a page, the close | `#0D1733` with a single blue light in the top right corner |

The footer is `#080F24`. A page alternates white and mist, and uses navy once or twice in the body at most, so the dark sections carry weight.

## 5. Glass

Glass is used in two ways.

**Deep glass** is the sheet a chart lies on: dark, coloured, almost opaque. It is what a slab is made of.

**Clear glass** is a dark translucent panel over a photo or a screen, with blur, so you can see that something continues behind it. Used for: the header bar, the phone menu, the quick links under the home headline, the card on a header photo, the chart over a trade photo, and the cards that overlap a sample screen.

| Token | Value |
|---|---|
| `--blur` | `blur(20px) saturate(150%)` |
| Over a photo | the hue's `--b` at 74%, or navy `#0D1733` at 60% |
| Over a page (header bar) | `#14224E` at 94%, because it must read over white too |

- No lit edge, no border, no glow, no shine. The blur itself is the effect.
- At most two blurred surfaces on a phone screen and four on a desktop: blur costs battery.
- No `backdrop-filter`, or `prefers-reduced-transparency`: the panel turns solid navy.

## 6. Slabs

A slab is a large sheet of deep glass that carries one graphic. It is the loudest thing in a section, and there is usually one per section.

```
┌──────────────────────────────────────────────┐  slab: one deep hue, radius 10
│ ◫  Title of the graphic          Sample data │  head: white icon, title, note
│    One line on how to read it                │
│                                              │
│            chart or screen                   │  straight on the sheet, no inner box
│                                              │
│  Key, source, one link                       │
└──────────────────────────────────────────────┘
```

| Part | Spec |
|---|---|
| Body | `linear-gradient(172deg, --a, --b)`, no border |
| Radius | 10px |
| Padding | `--wp`: `clamp(18px, 2.3vw, 32px)` on all sides |
| Head | 40px white line icon, title white, note 13.5px in `--on`. On phones the note drops under the title |
| Graphic | Directly on the sheet, in the slab chart colours |

Variants:

- `is-split`: words or controls on the left, the graphic on the right, from 900px.
- `no-well`: a sequence that reads left to right (the order path).
- **Service slab** (`Scenes.tsx`): text surface on top, and below it a photo with a real screen and one clear-glass card over it. The photo fades into the hue.
- **Trade slab** (`Trades.tsx`): one photo fills the slab, text tabs run across the top, the problem sits on the left and the chart on clear glass at the right.

Every slab states that its data is a sample, unless the visitor typed it in.

## 7. Tiles

A tile is a small quiet sheet that carries one fact, step, feature or link.

| Part | Spec |
|---|---|
| Body | Quiet `#EEF2F8` on white ground, white on mist, white at 7% on navy |
| Border | None, in any state |
| Radius | 8px |
| Padding | 24 to 30px |
| Icon | 52px navy plate with a white drawing |
| Hover (links only) | One step darker |
| Gap | 8px between tiles, so a set reads as one block |

Variants:

- `tile is-solid`: filled with the hue, white text, for the one tile in a set that matters most.
- `tile is-row`: icon on the left, for lists and links.
- `tile is-link`: the whole tile is the link.
- `tile-photo`: a photo fills the top half and the white icon sits on it, as on the trade and prototype pages.
- On navy, a sequence of steps drops its tiles altogether: icon, title, line, number.

Two, three or four to a row. Tiles in a row share a height. If items have an order, the number sits at the right, and only then.

## 8. Icons

White line drawings from Lucide, large, and nothing else.

- **On a coloured or dark surface, or a photo**, the drawing stands alone. No plate, no circle.
- **On white or mist**, white needs something to sit on, so there is one flat navy plate, `#16254D`. One layer, no edge.

| Size | Plate | Drawing on the plate | Drawing alone | Use |
|---|---|---|---|---|
| `xs` | 26px | 19px | 19px | Header links, footer |
| `sm` | 40px | 23px | 23px | Rows, tables, screens |
| `md` | 52px | 28px | 36px | Tiles |
| `lg` | 56px | 34px | 40px | Slab heads |
| `xl` | 68px | 38px | 54px | Section headings, page headers |

- Larger drawings use thinner strokes: 1.9 at 28px down to 1.35 at 54px, so all sizes look drawn with the same pen.
- **Every page header, section heading, slab and tile has one.** Small text links and table cells do not.
- The icon says what the section is about, not how it should feel. A cost section shows a percent sign, not a worried face.
- One icon keeps one meaning across the site. Section icons are set in `lib/section-icons.ts`.
- They are `aria-hidden`; the heading carries the meaning.

Fixed meanings:

| Icon | Means | Icon | Means |
|---|---|---|---|
| Globe | Website | Percent | App commission |
| ShoppingBag | Orders | TriangleAlert | A problem |
| IndianRupee | Payment | Tag | Price |
| MessageCircle | WhatsApp | KeyRound | Yours to keep |
| LayoutDashboard | System | ShieldCheck | Safety, promise |
| Megaphone | Marketing | Headset | Our team |
| BookOpenCheck | Books, Tally | Route | Steps, process |
| CalendarCheck | Bookings | CircleQuestionMark | Questions |

## 9. Charts and graphics

1. Pick the form from the question: amounts compared are bars, change over time is a line, where money goes is a flow (`Flow`, d3-sankey), who and when is a dot timeline, status by stage is a row of cells, places are a map.
2. Charts lie directly on the slab. There is no white or grey box behind them.
3. Marks: bars at most 28px wide with 4px rounded ends, lines 2.5px, dots 12px, 2px gaps between stacked parts.
4. Fills are one series colour. A flow may run from one colour to another, because the band really does go from one thing to the other.
5. Grid lines are white at 14%, 1px, behind the marks, and never more than five.
6. Two or more series always have a key. Values that matter are written on the chart.
7. Text in charts is HTML, at least 13px, and never wears a series colour.
8. Hover or tap shows the exact value through `title` or a visible label; the same value is in the accessible name.
9. Money is `₹` with Indian grouping: ₹1,56,000. Short form on axes: ₹20K, ₹1.5L.
10. The India map is `lib/india-map.ts` (MapSVG, CC BY 4.0). Keep the credit line.

### Sample screens

A screen is a window, not a drawing: a title bar, real column names, five to eight rows, one row in progress. Windows are white with an 8px radius. Phones are 205 to 330px wide with a dark bezel. An overlapping card is clear glass and covers part of both the screen and the photo, so the blur is visible.

## 10. Controls

| Control | Spec |
|---|---|
| Main button | Flat blue `#1F45C9`, white text, 52px, radius 6. On dark: white with navy text |
| Second button | Quiet fill, ink text. On dark: white at 16% |
| Small button | 44px, radius 6 |
| Tabs on a slab | White icon and text in a row; the chosen one has a 3px white underline and `aria-pressed` |
| Prototype tabs | Tiles; the chosen one is filled with its hue |
| Stepper | 44px targets on a quiet fill, the count between them |
| Slider | 4px track, 22px white thumb |
| Field | White, 44 to 52px, 1px `#C3CCDC`, 2px blue outline on focus. Fields are the one place a border is allowed: people need to see where to type |
| Accordion | Tile with a chevron or plus at the right, opens in place |

Every control has hover, pressed, focus and disabled states. Focus is a 3px outline, blue on light, white on dark. Pressed moves 1px down.

## 11. Header and footer

- The header is a **floating bar of navy glass**, 64px tall, radius 10, with white text and white icons over any ground.
- The current page's link sits on white at 14%.
- Below 1080px the links move into the menu: a navy glass sheet of plain tiles, each with a white icon.
- The home headline is followed by a row of quick links to the four services, so a visitor who knows what they want can skip the page.
- The closing call to action is a blue slab with a photo in it. The footer has a white icon beside each column title.

## 12. Prototypes

The prototypes are the best proof we have, so they get the most care. Every prototype has the same four parts:

1. **Tabs**: one per business type, filled with its colour when chosen. Restaurant is brick, clinic is green, dealer portal is blue.
2. **Phone**, the customer's side: the shop's name and icon on navy, rows with 44px steppers, and one large action that always states the amount.
3. **Notice**: when the customer acts, a notice under the phone says what just happened ("₹400 received by UPI"). It never covers a button.
4. **Desk**, the owner's side: a white sheet with three key figures, one small chart and the table. The new row arrives with a green wash, the figures roll to their new value (NumberFlow), and the chart gains the new order.

Rules: no dead buttons, totals must add up, GST is calculated, the whole flow works with a keyboard and announces its result, and "Sample data" is always visible. Names come from `lib/examples.ts`.

## 13. Motion

Everything moves the way glass does: it clears. Nothing bounces, spins, glows or slides in from the side.

| Name | What happens | When | Time |
|---|---|---|---|
| **Clear** | The graphic goes from frosted to sharp: blur 10px to 0, opacity 0.2 to 1 | A slab below the fold first enters the screen; a tab changes | 700ms, 500ms for a tab |
| **Draw** | Bars grow from the baseline; lines and flows are uncovered left to right | 150ms after Clear starts | 700 to 1000ms, 70ms apart |
| **Roll** | The digits of a figure roll to the new value | A slider moves, an order arrives | 500ms |
| **Arrive** | A new row opens with a green wash that fades; the notice rises 8px | After an action in a prototype | 450ms, wash 1600ms |
| **Underline** | The tab line grows from the left | A tab is chosen | 320ms |
| **Press** | 1px down | Press | 80ms |

- Easing is `cubic-bezier(0.2, 0.7, 0.2, 1)`. Colour changes take 160ms.
- Clear and Draw run **once** per slab. Scrolling back does not replay them.
- Nothing on the first screen waits for JavaScript. Only slabs below the fold are frosted, and only after the script has run.
- `prefers-reduced-motion`: everything is in its final state at once.
- On phones, Clear uses opacity only.
- Implemented in `components/GlassMotion.tsx`, `components/site/Rolling.tsx` and section 12 of `app/slabs.css`.

## 14. Layout

- Container 1312px, side padding `clamp(16px, 4.5vw, 64px)`.
- Section padding `clamp(64px, 7.5vw, 116px)`. Space separates sections; lines do not.
- Section heading: `xl` icon, 26px gap, heading, and the lead on the right from 960px. On phones the icon sits above.
- Left-aligned throughout.
- Radii are small: control 6, tile and icon plate 8, slab and header bar 10. Nothing is a pill except a phone's own corners.
- Breakpoints: 480, 600, 760, 960, 1080.

## 15. Accessibility and speed

- Text at least 4.5:1, large text and icons at least 3:1, measured on the lightest and darkest point behind it, photos included.
- Touch targets at least 44px.
- Colour never carries meaning alone: paid has a tick, due has an open ring.
- Headings in order, one `h1`. Charts have a text alternative or are real HTML.
- Everything works by keyboard; focus is always visible.
- No horizontal scrolling from 320px. Wide tables scroll inside their own labelled region.
- One font file is preloaded. Client code uses `Plate`, not `Badge`, so the icon set is not shipped. The only motion library is NumberFlow.

## 16. Words

Plain and specific, as you would say it across a counter. Buttons say what happens: "Chat on WhatsApp", "Pay ₹400 by UPI". No exclamation marks, no "supercharge", no claims we cannot show. Prices come from `lib/offers.ts`; WhatsApp messages from `lib/wa.ts`.

## 17. Do not

The first six were tried and rejected by the owner.

- Stripes, slanted bands, diagonal sheens, line textures or grid patterns.
- Two-layer icon badges, or any rectangle drawn behind another rectangle.
- Borders, rings or lit edges around tiles and slabs.
- Coloured icons, or a second colour inside an icon.
- Drawings that look like a child made them: mascots, cartoon people, blobs.
- A white or grey box inside a slab to hold a chart.
- Drop shadows, or glows around text.
- Grey placeholder bars.
- Rainbow gradients, or a gradient from one hue to another on a surface.
- Large soft corners. They make a business site look like a toy.
- More than one `is-solid` tile in a set of plans or options.
- Charts with two vertical scales.

## 18. Where it lives

| What | File |
|---|---|
| Hues, slabs, tiles, icons, photos, motion | `app/slabs.css` (loads last) |
| Older control and chart styles | `app/glass.css`, `app/theme.css` |
| `Badge`, `Slab`, `Tile` | `components/site/glass.tsx` (in client components use `Plate` from `Plate.tsx`) |
| `Photo`, `PhotoGlass` | `components/site/Photo.tsx`, `lib/photos.ts`, sizes by `scripts/brand/build_photos.py` |
| Rolling figures | `components/site/Rolling.tsx` |
| Hues by section, subject and icon | `lib/section-icons.ts` (`sectionIcon`, `hueFor`, `iconHue`) |
| Icon set | `components/Icon.tsx` |
| Chart panel and flow | `components/site/Flow.tsx` |
| Sample screens | `components/site/views.tsx`, `Scenes.tsx`, `Trades.tsx`, `Dashboard.tsx` |
| Prototypes | `components/site/Prototypes.tsx` |
| Motion | `components/GlassMotion.tsx` |
| Fonts | `app/fonts.ts`, `app/fonts/` |
| Logo and brand kit | `scripts/brand/` |

```tsx
<Section id="cost" title="What are your regulars costing you?">   {/* icon comes from lib/section-icons.ts */}
  <Slab icon="Percent" hue="brick" title="Cost a month" note="Your numbers">
    <CostChart />
  </Slab>
</Section>

<Tile icon="Key" hue="green" title="Your customer list">Every name and order, exported any day.</Tile>
```

## 19. Checklist before you ship a page

- [ ] Every section heading, slab and tile has an icon, and it means what the table says.
- [ ] Every icon is white. On white or mist it has one navy plate, elsewhere nothing.
- [ ] No tile or slab has a border, and no box sits inside another box.
- [ ] Each graphic is in a slab, and neighbouring slabs have different hues.
- [ ] Sample data is labelled and the sums are right.
- [ ] Text over a photo is at least 4.5:1 at its lightest point.
- [ ] Works with motion off, with JavaScript off, and by keyboard.
- [ ] No sideways scroll at 320, 390, 768 and 1440.
- [ ] `npm run lint` and `npm run build` pass.

## 20. Research

Open-source glass libraries read while writing this. We took ideas, not code: each of them needs Tailwind, WebGL or a neon palette, and plain CSS covers what we need in far less weight.

| Library | What we learned |
|---|---|
| [shadcn-glass-ui](https://github.com/Yhooi2/shadcn-glass-ui-library) | Name a few densities instead of picking an opacity each time |
| [crenspire/glass-ui](https://github.com/crenspire/glass-ui) | Tint the glass with the subject's colour, and give it a plain CSS fallback |
| [liquid-glass-react](https://github.com/rdev/liquid-glass-react) | Its refraction does not show in Safari or Firefox, so we do not rely on it |
| [glasscn-ui](https://github.com/itsjavi/glasscn-ui) | Filled glass needs 80 to 90% density to stay readable |
| [@mawtech/glass-ui](https://www.npmjs.com/package/@mawtech/glass-ui) | A counter-example: heavy blur and neon glows cost a lot on phones and do not look serious |

In use: [NumberFlow](https://github.com/barvian/number-flow) (MIT) for rolling figures, [d3-sankey](https://github.com/d3/d3-sankey) for flows, [Lucide](https://github.com/lucide-icons/lucide) for icons.

**razorpay.com**, studied at the owner's request. What makes it look professional is restraint, and we follow the discipline, not the look:

- Small corners and no borders. Ours are 6, 8 and 10px.
- One dark section at a time, used for weight.
- Photos of real people at work with a piece of the product over them. Our service and trade slabs do this.
- Quick links straight under the headline.
- Text tabs with an underline instead of pills.
- White line icons with no boxes in dark sections.

## 21. Photos

Photos give the glass something real to blur, and show the kind of place the customer works in.

- **Which**: the documentary set in `public/images/v2` and `public/images/snapshots`: shops, kitchens, workshops, desks, hands at work. Not `public/images/real`, where an old logo and invented brands are painted into the scene.
- **Where**: page headers, trade tiles and trade slabs, prototype tiles, blog covers, the closing slab. Never inside a chart, and never next to a claim as if the person said it.
- **How they meet glass**:
  - *Header with a chart*: the photo is a backdrop on the right at 62%, faded into the navy, and the chart slab lies over it.
  - *Service and trade slabs*: see section 6.
  - *Header without a chart*: the photo is the picture, radius 10, with one glass strip across its foot. The strip has a white icon, one fact of two to five words, and one line.
  - *Tile*: the photo fills the top, darkens towards its foot, and the white icon sits there.
- **Tone**: a light blue wash from the top, darker at the foot. No filters that change skin or food colours.
- **Honesty**: they show kinds of business, not our clients. Captions and alt text describe the scene only (`lib/photos.ts`).
- **One photo, one page view**: do not repeat a photo on a page. Posts on the same topic take different photos in turn.
- **Weight**: two sizes, 640 and 1200px wide, WebP. Only the header photo loads early; the rest are lazy.
