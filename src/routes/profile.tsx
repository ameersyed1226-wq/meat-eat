import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useUser } from "@/contexts/UserContext";
import { ChevronLeft, LogIn } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Meat & Eat" },
      { name: "description", content: "Manage your profile, orders, addresses, favorites and offers." },
    ],
  }),
  component: ProfileLayout,
});

function ProfileLayout() {
  const { isAuthed } = useUser();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isRoot = path === "/profile" || path === "/profile/";

  if (!isAuthed) {
    return (
      <div className="mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="glass rounded-3xl p-8 shadow-card">
          <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-gold text-3xl shadow-glow">👤</div>
          <h2 className="font-display text-xl font-bold">Sign in required</h2>
          <p className="mt-2 text-sm text-muted-foreground">Login to view your profile, orders and favorites.</p>
          <Link to="/login" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-2.5 font-bold text-gold-foreground shadow-glow">
            <LogIn className="h-4 w-4" /> Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md">
      {!isRoot && (
        <Link to="/profile" className="mx-5 mt-5 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="h-4 w-4" /> Back to profile
        </Link>
      )}
      <Outlet />
    </div>
  );
}
