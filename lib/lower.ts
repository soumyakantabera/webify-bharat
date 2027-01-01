const NAMES = /^(WhatsApp|Google|Stripe|Razorpay|Cashfree|Zoho|Odoo|Microsoft|Tally|Shiprocket|Meta|Instagram|Facebook|Udyam|Webify|Reach)$/;

/** Lower-case for the middle of a sentence, keeping brand names and short forms like SEO, CRM and GST. */
export const lower = (s: string) => s.replace(/[A-Za-z]+/g, (w) => (NAMES.test(w) || w === w.toUpperCase() ? w : w.toLowerCase()));
