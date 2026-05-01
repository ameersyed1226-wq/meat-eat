import { createFileRoute } from "@tanstack/react-router";
import { useUser, type Order } from "@/contexts/UserContext";
import { useState } from "react";
import { Receipt, RefreshCw, X, CheckCircle2, Truck, XCircle } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { items as menuItems } from "@/data/menu";
import { toast } from "sonner";

export const Route = createFileRoute("/profile/orders")({
  component: OrdersPage,
});

function fmt(d: number) {
  return new Date(d).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
}

function OrdersPage() {
  const { orders } = useUser();
  const [open, setOpen] = useState<Order | null>(null);
  const { add } = useCart();

  const reorder = (o: Order) => {
    let added = 0;
    o.items.forEach((it) => {
      const m = menuItems.find((mi) => mi.name === it.name);
      if (m) { for (let i = 0; i < it.qty; i++) add(m); added++; }
    });
    toast.success(added ? `Reordered ${added} items` : "Items unavailable");
    setOpen(null);
  };

  return (
    <div className="px-5 pt-6">
      <h1 className="font-display text-2xl font-extrabold">Order <span className="text-gradient-gold">History</span></h1>
      <p className="text-sm text-muted-foreground">Your recent orders</p>

      <div className="mt-5 space-y-3">
        {orders.length === 0 && (
          <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">No orders yet.</div>
        )}
        {orders.map((o) => (
          <button key={o.id} onClick={() => setOpen(o)} className="glass block w-full rounded-2xl p-4 text-left shadow-card transition hover:scale-[1.01] hover:shadow-glow">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">
                  <Receipt className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">#{o.id}</p>
                  <p className="text-xs text-muted-foreground">{fmt(o.date)}</p>
                </div>
              </div>
              <StatusBadge status={o.status} />
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{o.items.length} items · {o.payment}</span>
              <span className="font-bold text-gradient-gold">₹{o.total}</span>
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center" onClick={() => setOpen(null)}>
          <div className="glass w-full max-w-md rounded-3xl p-5 shadow-card animate-float-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Order #{open.id}</h2>
              <button onClick={() => setOpen(null)} className="rounded-full p-1 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <p className="text-xs text-muted-foreground">{fmt(open.date)} · {open.payment}</p>
            <div className="mt-3"><StatusBadge status={open.status} /></div>

            <div className="mt-4 space-y-2">
              {open.items.map((it, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="flex-1">{it.name} <span className="text-muted-foreground">× {it.qty}</span></span>
                  <span className="font-semibold">₹{it.price * it.qty}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="font-display text-lg font-extrabold text-gradient-gold">₹{open.total}</span>
            </div>

            <button
              onClick={() => reorder(open)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-gold py-3 font-bold text-gold-foreground shadow-glow"
            >
              <RefreshCw className="h-4 w-4" /> Reorder
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: Order["status"] }) {
  const map = {
    Delivered: { Icon: CheckCircle2, cls: "bg-emerald-500/15 text-emerald-400" },
    Cancelled: { Icon: XCircle, cls: "bg-red-500/15 text-red-400" },
    "Out for Delivery": { Icon: Truck, cls: "bg-amber-500/15 text-amber-400" },
  } as const;
  const { Icon, cls } = map[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${cls}`}>
      <Icon className="h-3 w-3" /> {status}
    </span>
  );
}
