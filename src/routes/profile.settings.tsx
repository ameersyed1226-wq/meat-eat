import { createFileRoute } from "@tanstack/react-router";
import { useUser } from "@/contexts/UserContext";
import { Moon, Bell, Languages } from "lucide-react";

export const Route = createFileRoute("/profile/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { settings, updateSettings } = useUser();

  return (
    <div className="px-5 pt-6">
      <h1 className="font-display text-2xl font-extrabold"><span className="text-gradient-gold">Settings</span></h1>
      <p className="text-sm text-muted-foreground">Personalize your experience</p>

      <div className="mt-5 space-y-2">
        <ToggleRow
          icon={<Moon className="h-5 w-5" />}
          label="Dark Mode"
          desc="Use dark theme across the app"
          value={settings.darkMode}
          onChange={(v) => updateSettings({ darkMode: v })}
        />
        <ToggleRow
          icon={<Bell className="h-5 w-5" />}
          label="Notifications"
          desc="Order updates & offers"
          value={settings.notifications}
          onChange={(v) => updateSettings({ notifications: v })}
        />

        <div className="glass rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">
              <Languages className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-semibold">Language</p>
              <p className="text-xs text-muted-foreground">App language preference</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            {(["English", "Tamil"] as const).map((l) => (
              <button
                key={l}
                onClick={() => updateSettings({ language: l })}
                className={`flex-1 rounded-full py-2 text-sm font-semibold transition ${
                  settings.language === l ? "bg-gradient-gold text-gold-foreground shadow-glow" : "glass text-muted-foreground"
                }`}
              >
                {l === "Tamil" ? "தமிழ்" : "English"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ icon, label, desc, value, onChange }: { icon: React.ReactNode; label: string; desc: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="glass flex items-center gap-3 rounded-2xl p-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-gold text-gold-foreground">{icon}</span>
      <div className="flex-1">
        <p className="font-semibold">{label}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative h-6 w-11 rounded-full transition ${value ? "bg-gradient-gold" : "bg-muted"}`}
        aria-pressed={value}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${value ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </div>
  );
}
