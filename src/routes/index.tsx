import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, MapPin, Clock, Phone, ChevronRight, Flame } from "lucide-react";
import { categories, items, reviews } from "@/data/menu";
import { ItemCard } from "@/components/ItemCard";
import heroImg from "@/assets/hero-feast.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Meat & Eat — Premium Family Restaurant in Chidambaram" },
      { name: "description", content: "Order crispy fried chicken, pizza, burgers and combos. 4.3★ rated family restaurant in Chidambaram." },
      { property: "og:title", content: "Meat & Eat — Premium Family Restaurant" },
      { property: "og:description", content: "Crispy chicken, sizzling pizza, juicy burgers — order now." },
    ],
  }),
  component: Home,
});

function Home() {
  const popular = items.filter((i) => i.popular).slice(0, 6);

  return (
    <div className="mx-auto max-w-md">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Welcome to</p>
          <h1 className="font-display text-2xl font-extrabold text-gradient-gold">Meat & Eat</h1>
        </div>
        <a href="tel:+918760613131" className="glass flex h-11 w-11 items-center justify-center rounded-full">
          <Phone className="h-4 w-4 text-gold" />
        </a>
      </header>

      {/* Hero */}
      <section className="relative mx-5 mt-5 overflow-hidden rounded-3xl shadow-card">
        <img src={heroImg} alt="Signature feast at Meat & Eat" width={1920} height={1080} className="h-56 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-gradient-gold px-2.5 py-1 text-xs font-bold text-gold-foreground">
              <Star className="h-3 w-3 fill-current" /> 4.3
            </span>
            <span className="text-xs text-white/80">2.4k+ reviews</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Crispy. Cheesy. Loaded.</h2>
          <p className="text-sm text-white/70">Family feasts, freshly fired up.</p>
          <Link to="/menu" className="mt-3 inline-flex items-center gap-1 rounded-full bg-gradient-gold px-5 py-2 text-sm font-bold text-gold-foreground shadow-glow">
            Order Now <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Info strip */}
      <div className="mx-5 mt-4 grid grid-cols-2 gap-2">
        <div className="glass flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs">
          <Clock className="h-4 w-4 text-gold" />
          <div>
            <p className="font-semibold">Open Now</p>
            <p className="text-muted-foreground">10AM – 10:30PM</p>
          </div>
        </div>
        <div className="glass flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs">
          <MapPin className="h-4 w-4 text-gold" />
          <div>
            <p className="font-semibold">Chidambaram</p>
            <p className="line-clamp-1 text-muted-foreground">S.P Kovil Street</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="mt-7 px-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Categories</h2>
          <Link to="/menu" className="text-xs font-semibold text-gold">See all</Link>
        </div>
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <Link key={c.id} to="/menu" search={{ cat: c.id } as never} className="group flex flex-col items-center gap-2">
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl shadow-card transition group-hover:shadow-glow">
                <img src={c.image} alt={c.name} loading="lazy" width={160} height={160} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute inset-0 flex items-end justify-center pb-1 text-2xl">{c.emoji}</span>
              </div>
              <span className="w-20 text-center text-xs font-semibold">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular */}
      <section className="mt-7 px-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold">
            <Flame className="h-5 w-5 text-gold" /> Top Rated
          </h2>
          <span className="rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-bold text-gold">4.3 ★</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {popular.map((it) => <ItemCard key={it.id} item={it} />)}
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-7 px-5">
        <h2 className="mb-3 font-display text-lg font-bold">What guests say</h2>
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {reviews.map((r) => (
            <div key={r.name} className="glass w-72 flex-shrink-0 rounded-2xl p-4 shadow-card">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-gold font-bold text-gold-foreground">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{r.name}</p>
                    <p className="text-[10px] text-muted-foreground">{r.time}</p>
                  </div>
                </div>
                <div className="flex">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">"{r.text}"</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-8 px-5 text-center text-[11px] text-muted-foreground">
        Meat & Eat • S.P Kovil Street, Chidambaram, TN 608001
      </p>
    </div>
  );
}
