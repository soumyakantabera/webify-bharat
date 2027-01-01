# The sample systems

Three systems work today at `/prototypes`, each with two linked sides: the customer's phone and the owner's screen. What one side does, the other side sees at once. Two more are specified below and not built yet.

They are the best proof we have, since we have no clients to show. Treat every number in them as something an owner will check.

## How they are built

```
components/proto/
  logic/shared.ts       money, clock, message types
  logic/restaurant.ts   data, rules and reducer: no React in here
  logic/clinic.ts
  logic/dealer.ts
  ui.tsx                Stage, Phone, Desk, Sheet, Stepper, Choice, Table, Chat, Upi, Tag
  Restaurant.tsx  Clinic.tsx  Dealer.tsx
  index.tsx             the three tabs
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
10. Add each new flow to `scripts/checks/prototypes.mjs` with the sums written out.

Look: white screens; a navy rail with white icons; the shop's own colour only inside its customer app (restaurant indigo `#3C3A85`, clinic teal `#1D5F63`, dealer blue `#1F45C9`), which the chosen tab and charts on the owner's screen share.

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

## 4. To build: Kirana store, Sharma Kirana, Jaipur

Customer colour ochre `#7A5700`. Uses the same `ui.tsx` parts.

**Customer's phone.** "Same as last month" opens with last month's basket, each line adjustable. Search and add from about 20 items in Staples, Oil and ghee, Snacks, Home care. Out-of-stock items offer a substitute to accept or decline. Delivery slot today or tomorrow. Pay by UPI, or add to the monthly account if the shop allows it. Messages.

**Shop's screen.**

| Page | What it does |
|---|---|
| Orders | To pack, packed, out, delivered. Packing is a tick list; a missing item asks the customer about a substitute |
| Regulars | Who is due, as the dot timeline from the home page. "Remind" sends a WhatsApp with last month's basket |
| Accounts | Monthly credit per family: limit, used, due date. Take a payment |
| Stock | On hand, low mark, buy list grouped by supplier |
| GST | Sales by tax rate for the month, ready for the accountant |

**Rules to write first.** Each item has a tax rate of 0, 5 or 18% (sample values, shown as sample). Prices include tax. A substitute changes the total only after the customer accepts. An account order is refused above the limit. Due means 28 days since the last order.

**Four to try.** Repeat last month's order. Offer a substitute. Remind a regular. Take an account payment.

## 5. To build: Coaching centre, name to be added to `lib/examples.ts`

Customer colour navy `#22356F`. Parent's phone against the office screen.

**Parent's phone.** Enquire for a class and batch, book a demo class, pay the admission fee, see instalments with due dates, pay one, get a receipt. Attendance this month as a small calendar. Messages.

**Office screen.**

| Page | What it does |
|---|---|
| Admissions | Board: Enquiry, Demo booked, Demo done, Admitted. Move by button, with a note and the next call date |
| Fees | Students against months: paid, due, late. Tap a cell to take a payment or send a reminder |
| Batches | Seats, teacher, timetable. A full batch stops admissions |
| Attendance | Mark a batch in one pass; absent sends a message to the parent |
| Month | Fees received, due, new admissions, demo classes that turned into admissions |

**Rules to write first.** The course fee splits into instalments that add up exactly, with the remainder in the first. A batch cannot go over its seats. Late means past the due date on the sample clock. A receipt number is used once.

**Four to try.** Book a demo from the phone. Admit the student. Take an instalment. Mark attendance.
