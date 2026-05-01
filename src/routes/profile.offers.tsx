import { createFileRoute } from "@tanstack/react-router";
import { offers } from "@/data/offers";
import { Copy, Tag } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile/offers")({
  component: OffersPage,
});

function OffersPage() {
  return (
    <div className="px-5 pt-6">
      <h1 className="font-display text-2xl font-extrabold">Offers & <span className="text-gradient-gold">Coupons</span></h1>
      <p className="text-sm text-muted-foreground">Save more on every order</p>

      <div className="mt-5 space-y-3">
        {offers.map((o) => (
          <div key={o.code} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${o.color} p-5 shadow-card`}>
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  <Tag className="h-3 w-3" /> {o.discount}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-white">{o.title}</h3>
                <p className="text-xs text-white/80">{o.desc}</p>
                <p className="mt-2 text-[10px] text-white/70">Expires: {o.expires}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl bg-black/30 p-2 backdrop-blur">
              <code className="px-2 font-mono text-sm font-bold text-white">{o.code}</code>
              <button
                onClick={() => { navigator.clipboard?.writeText(o.code); toast.success(`${o.code} copied`); }}
                className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-black"
              >
                <Copy className="h-3 w-3" /> Apply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
