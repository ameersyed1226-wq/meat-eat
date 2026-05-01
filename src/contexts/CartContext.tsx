import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { MenuItem } from "@/data/menu";

type CartLine = { item: MenuItem; qty: number };
type CartCtx = {
  lines: CartLine[];
  add: (item: MenuItem) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("meateat:cart");
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("meateat:cart", JSON.stringify(lines)); } catch {}
  }, [lines]);

  const add = (item: MenuItem) =>
    setLines((p) => {
      const existing = p.find((l) => l.item.id === item.id);
      if (existing) return p.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...p, { item, qty: 1 }];
    });

  const remove = (id: string) => setLines((p) => p.filter((l) => l.item.id !== id));
  const setQty = (id: string, qty: number) =>
    setLines((p) => (qty <= 0 ? p.filter((l) => l.item.id !== id) : p.map((l) => (l.item.id === id ? { ...l, qty } : l))));
  const clear = () => setLines([]);

  const value = useMemo<CartCtx>(() => ({
    lines, add, remove, setQty, clear,
    count: lines.reduce((s, l) => s + l.qty, 0),
    subtotal: lines.reduce((s, l) => s + l.qty * l.item.price, 0),
  }), [lines]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
};
