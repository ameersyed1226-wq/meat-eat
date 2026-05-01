import { createFileRoute, Link } from "@tanstack/react-router";
import { useUser } from "@/contexts/UserContext";
import { items as menuItems } from "@/data/menu";
import { ItemCard } from "@/components/ItemCard";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/profile/favorites")({
  component: FavoritesPage,
});

function FavoritesPage() {
  const { favorites } = useUser();
  const liked = menuItems.filter((m) => favorites.includes(m.id));

  return (
    <div className="px-5 pt-6">
      <h1 className="font-display text-2xl font-extrabold">Your <span className="text-gradient-gold">Favorites</span></h1>
      <p className="text-sm text-muted-foreground">{liked.length} saved items</p>

      {liked.length === 0 ? (
        <div className="glass mt-6 rounded-2xl p-10 text-center">
          <Heart className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">No favorites yet.</p>
          <Link to="/menu" className="mt-4 inline-flex rounded-full bg-gradient-gold px-5 py-2 text-sm font-bold text-gold-foreground shadow-glow">
            Browse menu
          </Link>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3">
          {liked.map((it) => <ItemCard key={it.id} item={it} />)}
        </div>
      )}
    </div>
  );
}
