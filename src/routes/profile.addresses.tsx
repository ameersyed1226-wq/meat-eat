import { createFileRoute } from "@tanstack/react-router";
import { useUser, type Address } from "@/contexts/UserContext";
import { useState } from "react";
import { MapPin, Plus, Trash2, Pencil, X, Home, Briefcase } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile/addresses")({
  component: AddressesPage,
});

function AddressesPage() {
  const { addresses, addAddress, updateAddress, removeAddress } = useUser();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [form, setForm] = useState<Omit<Address, "id">>({ label: "Home", line: "", city: "Chidambaram", pincode: "" });

  const startNew = () => { setEditing(null); setForm({ label: "Home", line: "", city: "Chidambaram", pincode: "" }); setOpen(true); };
  const startEdit = (a: Address) => { setEditing(a); setForm({ label: a.label, line: a.line, city: a.city, pincode: a.pincode }); setOpen(true); };

  const save = () => {
    if (!form.line.trim() || !form.pincode.trim()) { toast.error("Fill all fields"); return; }
    if (editing) { updateAddress(editing.id, form); toast.success("Address updated"); }
    else { addAddress(form); toast.success("Address added"); }
    setOpen(false);
  };

  return (
    <div className="px-5 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold">Saved <span className="text-gradient-gold">Addresses</span></h1>
          <p className="text-sm text-muted-foreground">Deliver to your favorite spots</p>
        </div>
        <button onClick={startNew} className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-glow">
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {addresses.length === 0 && <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">No saved addresses.</div>}
        {addresses.map((a) => {
          const Icon = a.label === "Home" ? Home : a.label === "Work" ? Briefcase : MapPin;
          return (
            <div key={a.id} className="glass rounded-2xl p-4 shadow-card">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="font-semibold">{a.label}</p>
                  <p className="text-sm text-muted-foreground">{a.line}</p>
                  <p className="text-sm text-muted-foreground">{a.city} - {a.pincode}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => startEdit(a)} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl glass py-2 text-sm font-semibold">
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button onClick={() => { removeAddress(a.id); toast.success("Address deleted"); }} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-500/15 py-2 text-sm font-semibold text-red-400">
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center" onClick={() => setOpen(false)}>
          <div className="glass w-full max-w-md rounded-3xl p-5 shadow-card animate-float-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">{editing ? "Edit" : "New"} Address</h2>
              <button onClick={() => setOpen(false)} className="rounded-full p-1 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>

            <div className="mt-4 flex gap-2">
              {(["Home", "Work", "Other"] as const).map((l) => (
                <button key={l} onClick={() => setForm({ ...form, label: l })}
                  className={`flex-1 rounded-full py-2 text-sm font-semibold transition ${form.label === l ? "bg-gradient-gold text-gold-foreground shadow-glow" : "glass text-muted-foreground"}`}>
                  {l}
                </button>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              <input value={form.line} onChange={(e) => setForm({ ...form, line: e.target.value })} placeholder="Address line" className="glass w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
              <div className="flex gap-2">
                <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" className="glass w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
                <input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} placeholder="Pincode" inputMode="numeric" className="glass w-32 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
              </div>
            </div>

            <button onClick={save} className="mt-4 w-full rounded-2xl bg-gradient-gold py-3 font-bold text-gold-foreground shadow-glow">
              {editing ? "Save changes" : "Add address"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
