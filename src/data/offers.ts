export type Offer = {
  code: string;
  title: string;
  desc: string;
  discount: string;
  expires: string;
  color: string;
};

export const offers: Offer[] = [
  { code: "WELCOME50", title: "₹50 off first order", desc: "On orders above ₹199", discount: "₹50 OFF", expires: "31 Dec 2026", color: "from-amber-400 to-yellow-600" },
  { code: "BUCKET20", title: "20% off on Buckets", desc: "Flat 20% on all chicken buckets", discount: "20% OFF", expires: "15 Jun 2026", color: "from-rose-500 to-red-700" },
  { code: "COMBO10", title: "₹100 off on Combos", desc: "Use on combo orders above ₹499", discount: "₹100 OFF", expires: "30 May 2026", color: "from-emerald-500 to-green-700" },
  { code: "FREESHIP", title: "Free Delivery", desc: "Above ₹299, no minimum distance", discount: "FREE", expires: "10 May 2026", color: "from-sky-500 to-blue-700" },
];
