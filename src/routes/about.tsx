import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, Star, Mail } from "lucide-react";
import heroImg from "@/assets/hero-feast.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Meat & Eat — Family Restaurant in Chidambaram" },
      { name: "description", content: "Learn about Meat & Eat, a 4.3★ family restaurant on S.P Kovil Street, Chidambaram. Open daily 10AM–10:30PM." },
      { property: "og:title", content: "About Meat & Eat" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-md">
      <div className="relative h-48 overflow-hidden">
        <img src={heroImg} alt="Meat & Eat" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-3 px-5">
          <h1 className="font-display text-3xl font-extrabold">About <span className="text-gradient-gold">Meat & Eat</span></h1>
          <div className="mt-1 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-gradient-gold px-2 py-0.5 text-xs font-bold text-gold-foreground">
              <Star className="h-3 w-3 fill-current" /> 4.3
            </span>
            <span className="text-xs text-muted-foreground">Google + Zomato</span>
          </div>
        </div>
      </div>

      <div className="px-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Meat & Eat is a family-loved restaurant in the heart of Chidambaram, serving freshly prepared
          fried chicken, sizzling pizzas, juicy burgers, and hearty combos. Every plate is built on flavor,
          quality and the warmth of home cooking.
        </p>

        <div className="mt-6 space-y-3">
          <Info icon={MapPin} title="Visit us" text="No.22/A, S.P Kovil Street, Chidambaram, Tamil Nadu – 608001" />
          <Info icon={Clock} title="Open today" text="10:00 AM – 10:30 PM" />
          <Info icon={Phone} title="Call to order" text="+91 87606 13131" href="tel:+918760613131" />
          <Info icon={Mail} title="Reservations" text="Walk-ins always welcome" />
        </div>

        <a
          href="https://maps.google.com/?q=22/A+S.P+Kovil+Street+Chidambaram"
          target="_blank"
          rel="noreferrer"
          className="mt-6 block w-full rounded-full bg-gradient-gold py-3 text-center font-bold text-gold-foreground shadow-glow"
        >
          Get Directions
        </a>
      </div>
    </div>
  );
}

function Info({ icon: Icon, title, text, href }: { icon: typeof MapPin; title: string; text: string; href?: string }) {
  const content = (
    <>
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-gold">
        <Icon className="h-4 w-4 text-gold-foreground" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{title}</p>
        <p className="text-sm font-semibold">{text}</p>
      </div>
    </>
  );
  return href ? (
    <a href={href} className="glass flex items-center gap-3 rounded-2xl p-3">{content}</a>
  ) : (
    <div className="glass flex items-center gap-3 rounded-2xl p-3">{content}</div>
  );
}
