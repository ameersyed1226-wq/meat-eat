import { createFileRoute } from "@tanstack/react-router";
import { useUser } from "@/contexts/UserContext";
import { Bell, Tag, Package, CheckCheck } from "lucide-react";

export const Route = createFileRoute("/profile/notifications")({
  component: NotificationsPage,
});

function NotificationsPage() {
  const { notifications, markAllRead } = useUser();
  const iconMap = { order: Package, offer: Tag, system: Bell } as const;

  return (
    <div className="px-5 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold"><span className="text-gradient-gold">Notifications</span></h1>
          <p className="text-sm text-muted-foreground">Updates from Meat & Eat</p>
        </div>
        <button onClick={markAllRead} className="flex items-center gap-1 rounded-full glass px-3 py-1.5 text-xs font-semibold">
          <CheckCheck className="h-3.5 w-3.5" /> Mark all
        </button>
      </div>

      <div className="mt-5 space-y-2">
        {notifications.length === 0 && <div className="glass rounded-2xl p-8 text-center text-sm text-muted-foreground">No notifications.</div>}
        {notifications.map((n) => {
          const Icon = iconMap[n.type];
          return (
            <div key={n.id} className={`glass relative flex gap-3 rounded-2xl p-4 ${!n.read ? "ring-1 ring-gold/30" : ""}`}>
              {!n.read && <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-gold" />}
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">
                <Icon className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="font-semibold">{n.title}</p>
                <p className="text-xs text-muted-foreground">{n.body}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {new Date(n.date).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
