import { createFileRoute } from "@tanstack/react-router";
import { useUser, type Review } from "@/contexts/UserContext";
import { useState } from "react";
import { Star, Trash2, Pencil, Plus, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile/reviews")({
  component: ReviewsPage,
});

function ReviewsPage() {
  const { reviews, addReview, updateReview, removeReview } = useUser();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Review | null>(null);
  const [form, setForm] = useState({ itemName: "", rating: 5, comment: "" });

  const start = (r?: Review) => {
    setEditing(r ?? null);
    setForm(r ? { itemName: r.itemName, rating: r.rating, comment: r.comment } : { itemName: "", rating: 5, comment: "" });
    setOpen(true);
  };

  const save = () => {
    if (!form.itemName.trim() || !form.comment.trim()) { toast.error("Fill all fields"); return; }
    if (editing) { updateReview(editing.id, form); toast.success("Review updated"); }
    else { addReview(form); toast.success("Review added"); }
    setOpen(false);
  };

  return (
    <div className="px-5 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold">My <span className="text-gradient-gold">Reviews</span></h1>
          <p className="text-sm text-muted-foreground">{reviews.length} reviews shared</p>
        </div>
        <button onClick={() => start()} className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-glow">
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {reviews.length === 0 && <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">No reviews yet.</div>}
        {reviews.map((r) => (
          <div key={r.id} className="glass rounded-2xl p-4 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{r.itemName}</p>
                <div className="mt-1 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-3.5 w-3.5 ${i < r.rating ? "fill-gold text-gold" : "text-muted-foreground"}`} />
                  ))}
                </div>
              </div>
              <span className="text-[10px] text-muted-foreground">
                {new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => start(r)} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl glass py-1.5 text-xs font-semibold">
                <Pencil className="h-3 w-3" /> Edit
              </button>
              <button onClick={() => { removeReview(r.id); toast.success("Review deleted"); }} className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-500/15 py-1.5 text-xs font-semibold text-red-400">
                <Trash2 className="h-3 w-3" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center" onClick={() => setOpen(false)}>
          <div className="glass w-full max-w-md rounded-3xl p-5 shadow-card animate-float-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">{editing ? "Edit" : "Write"} Review</h2>
              <button onClick={() => setOpen(false)} className="rounded-full p-1 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>

            <input value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} placeholder="Dish name" className="glass mt-4 w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />

            <div className="mt-3 flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} onClick={() => setForm({ ...form, rating: n })}>
                  <Star className={`h-7 w-7 transition ${n <= form.rating ? "fill-gold text-gold" : "text-muted-foreground"}`} />
                </button>
              ))}
            </div>

            <textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} placeholder="Share your thoughts..." rows={3} className="glass mt-3 w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />

            <button onClick={save} className="mt-4 w-full rounded-2xl bg-gradient-gold py-3 font-bold text-gold-foreground shadow-glow">
              {editing ? "Save changes" : "Post review"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
