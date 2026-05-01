import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { categories, items } from "@/data/menu";
import { ItemCard } from "@/components/ItemCard";

type MenuSearch = { cat?: string };

export const Route = createFileRoute("/menu")({
  validateSearch: (s: Record<string, unknown>): MenuSearch => ({
    cat: typeof s.cat === "string" ? s.cat : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Menu — Meat & Eat" },
      { name: "description", content: "Browse the full Meat & Eat menu: pizza, burgers, fried chicken, wraps, rice, beverages and combos." },
      { property: "og:title", content: "Meat & Eat Menu" },
      { property: "og:description", content: "Order from our full menu — fresh, hot, fast." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { cat } = Route.useSearch();
  const [active, setActive] = useState<string>(cat ?? "pizza");
  const [q, setQ] = useState("");
  const [showAllCats, setShowAllCats] = useState(false);

  const TOP_N = 4;
  const visibleCats = showAllCats ? categories : categories.slice(0, TOP_N);
  const hiddenCount = categories.length - TOP_N;

  const filtered = useMemo(() => {
    const base = items.filter((i) => i.category === active);
    if (!q.trim()) return base;
    const Q = q.toLowerCase();
    return items.filter((i) => i.name.toLowerCase().includes(Q) || i.desc.toLowerCase().includes(Q));
  }, [active, q]);

  return (
    <div className="mx-auto max-w-md">
      <header className="px-5 pt-6">
        <h1 className="font-display text-2xl font-extrabold">Our <span className="text-gradient-gold">Menu</span></h1>
        <p className="text-sm text-muted-foreground">Pick your favorites — fresh & hot.</p>

        <div className="glass mt-4 flex items-center gap-2 rounded-full px-4 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search dishes..."
            className="w-full bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
      </header>

      {/* Category pills — collapsible */}
      <div className="mt-5 px-5">
        <div className={`flex flex-wrap gap-2 ${showAllCats ? "" : "items-center"}`}>
          {visibleCats.map((c) => {
            const on = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => { setActive(c.id); setQ(""); }}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  on ? "bg-gradient-gold text-gold-foreground shadow-glow" : "glass text-muted-foreground"
                }`}
              >
                <span>{c.emoji}</span> {c.name}
              </button>
            );
          })}

          {hiddenCount > 0 && (
            <button
              onClick={() => setShowAllCats((v) => !v)}
              className="flex items-center gap-1 rounded-full glass px-4 py-2 text-xs font-semibold text-gold"
              aria-expanded={showAllCats}
            >
              {showAllCats ? (
                <>Less <ChevronUp className="h-3.5 w-3.5" /></>
              ) : (
                <>+{hiddenCount} More <ChevronDown className="h-3.5 w-3.5" /></>
              )}
            </button>
          )}
        </div>
      </div>

      <h2 className="mt-6 px-5 font-display text-lg font-bold">
        {q ? `Results for "${q}"` : categories.find((c) => c.id === active)?.name}
        <span className="ml-2 text-sm font-normal text-muted-foreground">{filtered.length} items</span>
      </h2>

      <div className="mt-3 grid grid-cols-2 gap-3 px-5">
        {filtered.map((it) => <ItemCard key={it.id} item={it} />)}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">No dishes match your search.</p>
      )}
    </div>
  );
}
