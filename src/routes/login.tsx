import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useUser } from "@/contexts/UserContext";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Meat & Eat" },
      { name: "description", content: "Sign in to Meat & Eat for orders, offers, and saved favorites." },
    ],
  }),
  component: LoginPage,
});

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1S8.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.7 2.5 2.5 6.8 2.5 12s4.2 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.07-1.1-.16-1.6H12z"/>
    </svg>
  );
}

function LoginPage() {
  const { login } = useUser();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      login({ name: "Arjun Ramesh", email: "arjun.r@gmail.com", phone: "+91 98765 43210" });
      toast.success("Signed in with Google");
      navigate({ to: "/profile" });
    }, 700);
  };

  const handlePhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 10) {
      toast.error("Enter name and a valid phone number");
      return;
    }
    login({ name: name.trim(), phone: phone.trim(), email: `${name.toLowerCase().replace(/\s+/g, ".")}@meateat.app` });
    toast.success(`Welcome, ${name.split(" ")[0]}!`);
    navigate({ to: "/profile" });
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-10">
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-2 shadow-glow">
          <img src="/src/assets/logo.png" alt="Meat & Eat Logo" className="h-full w-full object-contain" />
        </div>
        <h1 className="font-display text-3xl font-extrabold">Welcome to <span className="text-gradient-gold">Meat & Eat</span></h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to order, save favorites & track deliveries.</p>
      </div>

      <button
        onClick={handleGoogle}
        disabled={loading}
        className="glass mt-8 flex w-full items-center justify-center gap-3 rounded-2xl px-4 py-3.5 font-semibold transition hover:scale-[1.02] disabled:opacity-60"
      >
        <GoogleIcon />
        {loading ? "Signing in..." : "Continue with Google"}
      </button>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handlePhone} className="space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="glass w-full rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          placeholder="Phone number"
          className="glass w-full rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
        />
        <button type="submit" className="w-full rounded-2xl bg-gradient-gold py-3.5 font-bold text-gold-foreground shadow-glow transition hover:scale-[1.02]">
          Continue
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        By continuing you agree to our <span className="text-gold">Terms</span> & <span className="text-gold">Privacy</span>.
      </p>
      <Link to="/" className="mt-4 text-center text-xs text-muted-foreground underline">Back to home</Link>
    </div>
  );
}
