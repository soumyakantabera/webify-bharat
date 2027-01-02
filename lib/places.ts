import { EXAMPLE } from "@/lib/examples";

/** Sample places and questions for the "near me" map and the assistant, one set per trade. All names are examples. */
export type Trade = "retail" | "restaurant" | "healthcare" | "education" | "manufacturing" | "exporters" | "real-estate" | "hotel";
export type Place = { name: string; open: boolean; hours: string };
export type Ask = { q: string; words: string[]; a: string; page: string; fact: string; from: string };
type TradeSet = { q: string; you: Place; act: string; reply: string; others: [Place, Place, Place]; asks: [Ask, Ask, Ask] };

const P = (name: string, open: boolean, hours: string): Place => ({ name, open, hours });

export const TRADES: Record<Trade, TradeSet> = {
  retail: {
    q: "kirana store near me", you: P(EXAMPLE.kirana.name, true, "Open until 10 pm"), act: "Send my list", reply: "Send your list here. We pack it and deliver this evening.",
    others: [P("Corner General Store", true, "Open until 9 pm"), P("New Market Provisions", false, "Opens at 9 am"), P("Station Road Grocers", true, "Open until 8 pm")],
    asks: [
      { q: "Which kirana in Jaipur delivers in the evening?", words: ["deliver", "evening", "home"], a: "Sharma Kirana delivers every evening between 6 and 9. Delivery is free from ₹500.", page: "/delivery", fact: "Evening delivery, 6 to 9, every day. Free from ₹500.", from: "Delivery page" },
      { q: "Can I order last month's groceries again?", words: ["again", "repeat", "last", "order"], a: "Yes. Sharma Kirana keeps your last list, so you can change it and order again on your phone.", page: "/reorder", fact: "Your last list is saved. Change it and order again.", from: "Reorder page" },
      { q: "Is it open on Sunday?", words: ["open", "sunday", "time", "hour", "close"], a: "Yes. Sharma Kirana is open from 7 am to 10 pm on all seven days.", page: "Google Business Profile", fact: "Monday to Sunday, 7 am to 10 pm.", from: "Opening hours" },
    ],
  },
  restaurant: {
    q: "restaurant near me", you: P(EXAMPLE.restaurant.name, true, "Open until 11 pm"), act: "Hold a table", reply: "How many people, and what time? We will hold a table.",
    others: [P("Corner Canteen", true, "Open until 9 pm"), P("Lake View Dhaba", true, "Open until 12 am"), P("Tiffin Room", false, "Opens at 12 pm")],
    asks: [
      { q: "Where can I book a Bengali thali for 6 tonight?", words: ["book", "table", "tonight", "six"], a: "Annapurna Rasoi takes table bookings on WhatsApp until 9 pm the same day, for groups of up to 12.", page: "/book", fact: "Same-day tables until 9 pm. Groups of up to 12.", from: "Booking page" },
      { q: "How much is a veg thali?", words: ["much", "price", "cost", "thali", "rate"], a: "The veg thali at Annapurna Rasoi is ₹180, with GST included.", page: "/menu", fact: "Veg thali ₹180. Prices include GST.", from: "Menu page" },
      { q: "Is it open late?", words: ["open", "late", "time", "hour", "close"], a: "Annapurna Rasoi is open from 12 to 3:30 and from 6:30 to 11 pm, every day.", page: "Google Business Profile", fact: "12 to 3:30 pm, 6:30 to 11 pm.", from: "Opening hours" },
    ],
  },
  healthcare: {
    q: "dentist near me", you: P(EXAMPLE.clinic.name, true, "Open until 7 pm"), act: "Book a visit", reply: "Is it a check-up, a cleaning or pain? We will send you the free times.",
    others: [P("City Tooth Clinic", false, "Opens at 4 pm"), P("Care Dental Room", true, "Open until 6 pm"), P("Market Road Dentist", true, "Open until 8 pm")],
    asks: [
      { q: "Which dentist in Pune takes WhatsApp bookings?", words: ["book", "whatsapp", "appointment", "slot"], a: "Sunrise Dental takes bookings on WhatsApp and shows the free times before you choose.", page: "/booking", fact: "Book on WhatsApp. See the free times first.", from: "Booking page" },
      { q: "How much is a check-up?", words: ["much", "price", "cost", "fee"], a: "A check-up at Sunrise Dental is ₹500. A cleaning is ₹800.", page: "/fees", fact: "Check-up ₹500. Cleaning ₹800.", from: "Fees page" },
      { q: "Is it open in the evening?", words: ["open", "evening", "time", "hour", "close"], a: "Yes. Sunrise Dental is open from 10 to 1 and from 4 to 7, Tuesday to Saturday.", page: "Google Business Profile", fact: "Tuesday to Saturday, 10 to 1 and 4 to 7.", from: "Opening hours" },
    ],
  },
  education: {
    q: "coaching classes near me", you: P(EXAMPLE.coaching.name, true, "Open until 8 pm"), act: "Book a demo class", reply: "Which class is your child in? We will send the next demo dates.",
    others: [P("Corner Study Point", true, "Open until 7 pm"), P("Science Tutorial Room", false, "Opens at 4 pm"), P("Evening Maths Class", true, "Open until 9 pm")],
    asks: [
      { q: "Which coaching in Lucknow gives a free demo class?", words: ["demo", "free", "trial"], a: "Bright Path Classes offers one free demo class for Classes 9, 10 and 12. You can book it online.", page: "/demo", fact: "One free demo class. Classes 9, 10 and 12.", from: "Demo page" },
      { q: "Can I pay the fees in instalments?", words: ["fee", "pay", "instalment", "cost", "much"], a: "Yes. The Class 10 course at Bright Path Classes is ₹30,000, in four instalments of ₹7,500.", page: "/fees", fact: "Class 10: ₹30,000 in four parts of ₹7,500.", from: "Fees page" },
      { q: "How many students are in a batch?", words: ["many", "student", "batch", "size", "seat"], a: "Bright Path Classes keeps each batch to 20 students.", page: "/batches", fact: "20 students in each batch.", from: "Batches page" },
    ],
  },
  manufacturing: {
    q: "valve manufacturer near me", you: P(EXAMPLE.traders.name, true, "Open until 6 pm"), act: "Ask for a price list", reply: "Which sizes do you need, and how many? We will send a price list.",
    others: [P("Canal Road Fittings", true, "Open until 5 pm"), P("Steel Gate Works", false, "Opens at 9 am"), P("North Yard Castings", true, "Open until 6 pm")],
    asks: [
      { q: "Who makes brass ball valves in Ludhiana?", words: ["who", "make", "valve", "brass"], a: "Gupta Traders in Ludhiana supplies brass ball valves from 15 mm to 50 mm.", page: "/products/ball-valves", fact: "Brass ball valves, 15 mm to 50 mm.", from: "Product page" },
      { q: "What is the smallest order?", words: ["small", "minimum", "moq", "least", "order"], a: "The smallest order at Gupta Traders is one box. A box of 20 mm ball valves holds 10.", page: "/dealers", fact: "Smallest order: one box of 10.", from: "Dealer page" },
      { q: "Do they give a GST invoice?", words: ["gst", "invoice", "bill", "tax"], a: "Yes. Gupta Traders sends a GST invoice with each dispatch.", page: "/dealers", fact: "GST invoice with each dispatch.", from: "Dealer page" },
    ],
  },
  exporters: {
    q: "handloom exporter near me", you: P(EXAMPLE.exporter.name, true, "Open until 6 pm"), act: "Ask for a quote", reply: "Which design, how many pieces and which port? We will send a quote.",
    others: [P("Canal Side Weavers", true, "Open until 5 pm"), P("Old Town Rugs", false, "Opens at 10 am"), P("Mill Road Textiles", true, "Open until 7 pm")],
    asks: [
      { q: "Which Indian supplier exports cotton throws in small lots?", words: ["small", "minimum", "moq", "lot", "supplier"], a: "Neel Handlooms in Panipat exports cotton throws from 50 pieces.", page: "/products/throws", fact: "Cotton throws. Smallest order 50 pieces.", from: "Product page" },
      { q: "Can I pay by card from abroad?", words: ["pay", "card", "currency", "dollar"], a: "Yes. Neel Handlooms takes cards in US dollars, euros and pounds, with 30% in advance.", page: "/how-to-order", fact: "Cards in USD, EUR and GBP. 30% in advance.", from: "How to order" },
      { q: "Which papers come with the shipment?", words: ["paper", "document", "ship", "customs"], a: "Neel Handlooms sends the invoice, packing list, shipping bill and bill of lading with each order.", page: "/how-to-order", fact: "Invoice, packing list, shipping bill, bill of lading.", from: "How to order" },
    ],
  },
  hotel: {
    q: "homestay near me", you: P(EXAMPLE.hotel.name, true, "Open until 10 pm"), act: "Ask for a room", reply: "Which dates, and how many people? We will send the free rooms and the price.",
    others: [P("Hill Road Lodge", true, "Open until 9 pm"), P("Old Bazaar Guest House", false, "Opens at 11 am"), P("Lake Path Rooms", true, "Open until 11 pm")],
    asks: [
      { q: "Which homestay in Shimla takes direct bookings?", words: ["book", "direct", "room", "which"], a: "Deodar House takes bookings on its own website, with an advance by UPI or card.", page: "/book", fact: "Book direct. Advance by UPI or card.", from: "Booking page" },
      { q: "How much is a room for two?", words: ["much", "price", "cost", "rate", "two"], a: "A double room at Deodar House is ₹2,400 a night, with breakfast.", page: "/rooms", fact: "Double room ₹2,400 a night, breakfast included.", from: "Rooms page" },
      { q: "What time is check-in?", words: ["check", "time", "arrive", "early", "late"], a: "Check-in at Deodar House is from 1 pm. Early check-in is free when the room is ready.", page: "/rooms", fact: "Check-in from 1 pm, check-out by 11 am.", from: "Rooms page" },
    ],
  },
  "real-estate": {
    q: "flats for sale near me", you: P(EXAMPLE.homes.name, true, "Site open until 6 pm"), act: "Book a site visit", reply: "Which day suits you? We will send the location and the agent's name.",
    others: [P("Hill View Flats", true, "Site open until 5 pm"), P("Ring Road Residency", false, "Opens at 10 am"), P("Garden Lane Homes", true, "Site open until 6 pm")],
    asks: [
      { q: "Which project in Bhubaneswar has 2 BHK flats ready to visit?", words: ["2", "bhk", "visit", "ready", "which"], a: "Banyan Court Homes has 2 BHK flats with a sample flat open for visits every day.", page: "/visit", fact: "Sample flat open every day, 10 to 6.", from: "Visit page" },
      { q: "What does a 2 BHK cost?", words: ["cost", "price", "much", "lakh"], a: "2 BHK flats at Banyan Court Homes start at ₹48 lakh, before registration and GST.", page: "/prices", fact: "2 BHK from ₹48 lakh, before registration and GST.", from: "Price page" },
      { q: "Can I see the floor plan first?", words: ["plan", "floor", "layout", "see"], a: "Yes. Banyan Court Homes shows the plan and size of each flat on its website.", page: "/plans", fact: "Plans and sizes for each flat.", from: "Plans page" },
    ],
  },
};
const CITY_NAMES = new RegExp(Object.values(EXAMPLE).map((e) => e.city).join("|"), "g");
/** The sample questions, asked about the city whose page this is. */
export const asksIn = (asks: Ask[], city?: string): Ask[] => (city ? asks.map((a) => ({ ...a, q: a.q.replace(CITY_NAMES, city), a: a.a.replace(CITY_NAMES, city), fact: a.fact.replace(CITY_NAMES, city) })) : asks);
export const asTrade = (slug: string): Trade => (slug in TRADES ? (slug as Trade) : "restaurant");
