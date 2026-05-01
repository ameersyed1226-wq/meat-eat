import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Meat & Eat" },
      { name: "description", content: "Review your order and check out." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, setQty, remove, subtotal, clear, count } = useCart();
  const delivery = subtotal > 0 ? (subtotal > 499 ? 0 : 30) : 0;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  if (count === 0) {
    return (
      <div className="mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="glass mb-6 flex h-24 w-24 items-center justify-center rounded-full">
          <ShoppingBag className="h-10 w-10 text-gold" />
        </div>
        <h2 className="font-display text-2xl font-bold">Your cart is empty</h2>
        <p className="mt-2 text-sm text-muted-foreground">Add some delicious items to get started.</p>
        <Link to="/menu" className="mt-6 rounded-full bg-gradient-gold px-6 py-2.5 font-bold text-gold-foreground shadow-glow">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md">
      <header className="flex items-center justify-between px-5 pt-6">
        <h1 className="font-display text-2xl font-extrabold">Your <span className="text-gradient-gold">Cart</span></h1>
        <button onClick={clear} className="text-xs text-muted-foreground hover:text-destructive">Clear all</button>
      </header>

      <div className="mt-5 space-y-3 px-5">
        {lines.map(({ item, qty }) => (
          <div key={item.id} className="glass animate-float-up flex gap-3 rounded-2xl p-3 shadow-card">
            <img src={item.image} alt={item.name} loading="lazy" className="h-20 w-20 flex-shrink-0 rounded-xl object-cover" />
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h3 className="line-clamp-1 font-semibold">{item.name}</h3>
                <p className="text-xs text-muted-foreground">₹{item.price}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 rounded-full bg-gradient-gold p-1 text-gold-foreground">
                  <button onClick={() => setQty(item.id, qty - 1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10">
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="min-w-4 text-center text-sm font-bold">{qty}</span>
                  <button onClick={() => setQty(item.id, qty + 1)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/10">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <span className="font-bold text-gold">₹{item.price * qty}</span>
              </div>
            </div>
            <button onClick={() => remove(item.id)} className="self-start text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="glass mx-5 mt-5 space-y-2 rounded-2xl p-4 shadow-card">
        <Row label="Subtotal" value={`₹${subtotal}`} />
        <Row label="GST (5%)" value={`₹${tax}`} />
        <Row label="Delivery" value={delivery === 0 ? "FREE" : `₹${delivery}`} accent={delivery === 0} />
        <div className="border-t border-white/10 pt-2">
          <Row label="Total" value={`₹${total}`} bold />
        </div>
      </div>

      <button
        onClick={() => { toast.success("Order placed! 🎉", { description: "Your feast will arrive shortly." }); clear(); }}
        className="mx-5 mt-5 flex w-[calc(100%-2.5rem)] items-center justify-between rounded-full bg-gradient-gold px-6 py-4 text-base font-bold text-gold-foreground shadow-glow transition hover:scale-[1.02]"
      >
        <span>Place Order</span>
        <span>₹{total}</span>
      </button>

      {subtotal < 499 && (
        <p className="mt-3 px-5 text-center text-xs text-muted-foreground">
          Add ₹{499 - subtotal} more for <span className="text-gold">FREE delivery</span>
        </p>
      )}
    </div>
  );
}

function Row({ label, value, bold, accent }: { label: string; value: string; bold?: boolean; accent?: boolean }) {
  return (
    <div className={`flex items-center justify-between text-sm ${bold ? "text-base font-bold" : ""}`}>
      <span className={bold ? "" : "text-muted-foreground"}>{label}</span>
      <span className={accent ? "text-green-400" : bold ? "text-gradient-gold" : ""}>{value}</span>
    </div>
  );
}
