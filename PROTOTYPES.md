# The sample systems

Seven systems work today. All are at `/prototypes`, and each one also runs on its own trade page (`/industries/…`, through `<System id="…" />`). Each has two linked sides: the customer's phone and the owner's screen. What one side does, the other side sees at once.

They are the best proof we have, since we have no clients to show. Treat every number in them as something an owner will check.

## How they are built

```
components/proto/
  logic/shared.ts       money, clock, message types
  logic/restaurant.ts   data, rules and reducer: no React in here
  logic/clinic.ts
  logic/dealer.ts  kirana.ts  coaching.ts  exporter.ts  homes.ts
  logic/tools.ts        rules for the small samples in components/try
  ui.tsx                Stage, Phone, Desk, Sheet, Stepper, Choice, Table, Face, Figures, Chat, Upi, Tag
  Restaurant.tsx  Kirana.tsx  Clinic.tsx  Coaching.tsx  Dealer.tsx  Exporter.tsx  Homes.tsx
  index.tsx             System (one) and Systems (the seven tabs, loaded when opened)
app/proto.css
```

Rules for changing or adding one:

1. **Rules go in `logic/`**, as plain functions and one reducer. A screen never works out a total itself.
2. **Totals are derived, never stored.** Today's sales come from the list of orders, reminders come from the calendar.
3. **A refused action changes nothing.** The reducer checks its own conditions (slot free, credit left, stock there), even when the button is already disabled.
4. **A fixed sample clock**, so the page is the same on every visit and matches the built HTML.
5. **Each action moves both sides**: the other screen updates, a notice appears there, and a message lands in the customer's Messages.
6. **Four things to try** sit above, tick themselves off, and can all be done in two minutes.
7. **Start again** resets everything.
8. **No dead buttons.** If it looks tappable, it works.
9. Payment never asks for a PIN or a card number, and says no money moves.
10. Add each new flow to `scripts/checks/prototypes.mjs` or `prototypes-trades.mjs` with the sums written out.

Look: white screens and a navy rail with white icons. On the owner's screen each page has its own deep colour (`--t` in `app/site.css`: blue, teal, indigo, steel, slate, in rail order) for the menu button, title band and chosen row. Key figures are solid tiles; people get initials on a colour (`Face`); bronze means waiting, brick means late. The customer app keeps the shop's colour: restaurant and real estate indigo, clinic and exporter teal, dealer blue, kirana steel, coaching navy.

## 1. Restaurant: Annapurna Rasoi, Kolkata

**Customer's phone**

| Screen | What it does |
|---|---|
| Menu | 11 dishes in 4 sections, filter chips, veg and non-veg marks, sold-out dishes greyed with the reason |
| Dish options | Half or full, mild to hot, a note for the kitchen, quantity |
| Your order | Change quantities, delivery or pickup, offer, GST included, UPI or cash |
| UPI approval | Stands in for their UPI app |
| My orders | Each order followed from placed to delivered, and "Order this again" |
| Messages | What the restaurant's WhatsApp sent, with times |

**Owner's screen**

| Page | What it does |
|---|---|
| Orders | Board: New, Cooking, Packed, On the way. Filter by source. Accept, or "Can't make it" with a refund. Finished orders below |
| Menu | Price, sold today, and a switch that takes a dish off the phone at once |
| Customers | Orders, total spent, average. Send ₹50 off on WhatsApp |
| Today | Orders by hour, most ordered, own channel against apps, how it was paid |
| Day close | Finish open orders, count the cash, one balanced entry to Tally |

**Rules.** Delivery ₹30, free from ₹500 after any offer. Offer ₹50 from ₹300 of food, used once. Prices include 5% GST, so tax is `total - total / 1.05`. Cash counts as received only on delivery. Delivery app orders stand on their own line because the app settles them. The day closes only when nothing is open.

**Check.** 1 veg thali 180 + 2 mishti doi 100 + 1 half kosha mangsho 190 = 470, plus 30 delivery = 500.

## 2. Clinic: Sunrise Dental, Pune

**Patient's phone**: choose a visit (5 kinds, ₹400 to ₹2,000), a dentist or "any", one of 5 days, a free time, add a note, pay now or at the clinic. My visits: move or cancel. Messages.

**Front desk**

| Page | What it does |
|---|---|
| Calendar | Two dentists side by side, two sittings. Tap a visit for its card, tap an empty time to add a walk-in. Check in, call to the chair, finish, did not come |
| Patients | Alerts, this week, history, six-month recall on WhatsApp |
| Reminders | Three switches, and the list of messages they produce |
| Fees | Received and still to collect by day, visit by visit |

**Rules.** A time is free when the dentist sits that day, the visit fits inside one sitting, it is still to come, and nobody holds it. One-hour visits need two half hours. "Any dentist" takes the first who can do that work. Moving keeps the fee; cancelling returns it and frees the time. Reminders are built from the calendar, so moving a visit moves its reminders. Someone who books today for today gets no evening-before reminder. Check-in opens on the day.

## 3. Dealer portal: Gupta Traders, Ludhiana

**Dealer's phone**: price list with search and their own tier price, order in boxes, tax split, credit check, order status, goods received, invoice, credit meter, ledger, pay dues by UPI, messages.

**Factory's screen**

| Page | What it does |
|---|---|
| Orders | Every order with its stage. Confirm, produce what is short, dispatch with transport and LR number, which makes the invoice |
| Stock | In hand, reserved, free, reorder mark. Add 20 |
| Dealers | Credit used, overdue days, price tier A, B or C: change it and the phone's prices change |
| Books | Invoices and receipts waiting for Tally, sent together |

**Rules.** Tier A 12%, B 8%, C 4% below list; 10 boxes or more of one item, 3% more off. 18% GST, split into CGST and SGST inside Punjab, IGST to another state. Credit used is unpaid invoices plus orders not invoiced yet. An order over the limit cannot go on credit. Stock is reserved on confirming and leaves on dispatch. Placed orders keep their price when a tier changes. The ledger balance always equals the dues.

**Check.** 10 × 2,225 + 12 × 2,047 = 46,814. With 18% GST: 55,240.52. Dues 1,12,400 + 55,240.52 = 1,67,640.52.

## 4. Kirana store: Sharma Kirana, Jaipur

- Phone (Meena D.): last month's list with steppers (₹1,550), search and add, delivery slot, UPI or monthly account, order trail, substitute answer, messages.
- Shop: Orders (pack list), Regulars, Accounts, Stock with a buy list by supplier, GST by rate.
- Rules: a missing item marks the stock finished and asks the customer. The total changes only after the answer, and the difference goes back or is paid at the door. An account order past the limit is refused. A regular is due 28 days after the last order.

## 5. Coaching: Bright Path Classes, Lucknow

- Phone (parent of Anya S.): class, batch and demo day, fees with receipts, timetable and attendance, messages.
- Office: Admissions board with seats, Fees, Batches, Attendance, Month.
- Rules: instalments are whole rupees and always add up (₹20,000 in three is 6,668 + 6,666 + 6,666). A full batch stops admissions. A receipt number is used once. Late means past due on the sample date. Instalments are taken in order.

## 6. Exporter: Neel Handlooms, Panipat

- Phone (Clara B., Hamburg): catalogue in euro, dollar or pound, quantity above the smallest order, quote, 30% advance, balance, trail.
- Export desk: Orders with the quote, Papers, Money in rupees.
- Rules: rates are fixed samples and say so. Unit prices are rounded first, so lines always add up. Balance is total minus advance. Nothing ships until all four papers are ticked.

## 7. Real estate: Banyan Court Homes, Bhubaneswar

- Phone (Nisha R.): flats by size, price, loan payment, site visit, hold for 7 days with a refundable ₹25,000.
- Sales office: Visits with a week plan, Flats, Follow-up, Sources.
- Rules: an agent cannot be booked twice at one time. A flat can be held only when free. Each floor adds ₹40,000. The loan payment is the standard equal-instalment sum.

## The small samples on other pages

`components/try` holds the working panels: search, map, AI answer, ads, campaign, report, store, chat, dashboard, invoice, filings, leads, access, mail, tools, brand, filing finder, papers list, monthly charges and city search. `components/site/SampleTabs.tsx` puts several in one set of tabs. Content per trade is in `lib/places.ts`, rules in `logic/tools.ts`, look in `app/site.css`. Each has one line saying what to try, and every button changes something. `npm run smoke` presses them all.
