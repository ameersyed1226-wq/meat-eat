import { Plus, Minus, Star, Heart } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { useCart } from "@/contexts/CartContext";
import { useUser } from "@/contexts/UserContext";

export function ItemCard({ item }: { item: MenuItem }) {
  const { lines, add, setQty } = useCart();
  const { isFavorite, toggleFavorite } = useUser();
  const line = lines.find((l) => l.item.id === item.id);
  const fav = isFavorite(item.id);

  return (
    <div className="glass animate-float-up overflow-hidden rounded-2xl shadow-card transition hover:-translate-y-0.5 hover:shadow-glow">
      <div className="relative h-36 overflow-hidden">
        <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
        {item.popular && (
          <span className="absolute left-2 top-2 rounded-full bg-gradient-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-foreground">
            Popular
          </span>
        )}
        <span className={`absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded border-2 ${item.veg ? "border-green-400" : "border-red-400"} bg-black/60`}>
          <span className={`h-2 w-2 rounded-full ${item.veg ? "bg-green-400" : "bg-red-400"}`} />
        </span>
        <button
          onClick={() => toggleFavorite(item.id)}
          aria-label="favorite"
          className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 transition hover:scale-110"
        >
          <Heart className={`h-3.5 w-3.5 ${fav ? "fill-red-500 text-red-500" : "text-white"}`} />
        </button>
        <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-xs">
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="font-semibold">{item.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="space-y-2 p-3">
        <div>
          <h3 className="line-clamp-1 font-display font-semibold">{item.name}</h3>
          <p className="line-clamp-1 text-xs text-muted-foreground">{item.desc}</p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-lg font-bold text-gradient-gold">₹{item.price}</span>

          {line ? (
            <div className="flex items-center gap-2 rounded-full bg-gradient-gold p-1 text-gold-foreground">
              <button onClick={() => setQty(item.id, line.qty - 1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10">
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-4 text-center text-sm font-bold">{line.qty}</span>
              <button onClick={() => setQty(item.id, line.qty + 1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10">
                <Plus className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => add(item)}
              className="flex items-center gap-1 rounded-full bg-gradient-gold px-3 py-1.5 text-xs font-bold text-gold-foreground shadow-glow transition hover:scale-105"
            >
              <Plus className="h-3 w-3" /> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
