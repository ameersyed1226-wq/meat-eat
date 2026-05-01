import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useUser } from "@/contexts/UserContext";
import { Pencil, Package, MapPin, Heart, Tag, Star, Settings, Bell, ChevronRight, ShieldCheck, LogOut } from "lucide-react";

export const Route = createFileRoute("/profile/")({
  component: ProfileHome,
});

function ProfileHome() {
  const { user, totalSpent, orders, favorites, notifications, logout } = useUser();
  const navigate = useNavigate();
  const unread = notifications.filter((n) => !n.read).length;

  const tiles: { to: string; icon: typeof Package; label: string; badge?: string }[] = [
    { to: "/profile/orders", icon: Package, label: "My Orders", badge: `${orders.length}` },
    { to: "/profile/addresses", icon: MapPin, label: "Saved Addresses" },
    { to: "/profile/favorites", icon: Heart, label: "Favorites", badge: `${favorites.length}` },
    { to: "/profile/offers", icon: Tag, label: "Offers & Coupons" },
    { to: "/profile/reviews", icon: Star, label: "My Reviews" },
    { to: "/profile/notifications", icon: Bell, label: "Notifications", badge: unread > 0 ? `${unread}` : undefined },
    { to: "/profile/settings", icon: Settings, label: "Settings" },
    { to: "/profile/account", icon: ShieldCheck, label: "Account Settings" },
  ];

  return (
    <div>
      {/* Header card */}
      <div className="px-5 pt-6">
        <div className="glass rounded-3xl p-5 shadow-card">
          <div className="flex items-center gap-4">
            <img src={user!.avatar} alt={user!.name} className="h-16 w-16 rounded-full border-2 border-gold object-cover" />
            <div className="flex-1">
              <h1 className="font-display text-lg font-extrabold">{user!.name}</h1>
              <p className="text-xs text-muted-foreground">{user!.phone}</p>
              <p className="text-xs text-muted-foreground">{user!.email}</p>
            </div>
            <Link to="/profile/account" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-glow">
              <Pencil className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 gap-2 px-5">
        <Stat label="Orders" value={`${orders.length}`} />
        <Stat label="Spent" value={`₹${totalSpent}`} />
        <Stat label="Favorites" value={`${favorites.length}`} />
      </div>

      {/* Tiles */}
      <div className="mt-5 space-y-2 px-5">
        {tiles.map(({ to, icon: Icon, label, badge }) => (
          <Link key={to} to={to} className="glass flex items-center gap-3 rounded-2xl p-4 transition hover:scale-[1.01] hover:shadow-glow">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">
              <Icon className="h-5 w-5" />
            </span>
            <span className="flex-1 font-semibold">{label}</span>
            {badge && (
              <span className="rounded-full bg-gold/15 px-2 py-0.5 text-xs font-bold text-gold">{badge}</span>
            )}
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </div>

      <div className="mt-8 px-5 pb-8">
        <button
          onClick={() => {
            logout();
            navigate({ to: "/login" });
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-red-500/20 bg-red-500/10 py-4 font-bold text-red-500 transition hover:bg-red-500 hover:text-white"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-3 text-center shadow-card">
      <p className="font-display text-lg font-extrabold text-gradient-gold">{value}</p>
      <p className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
