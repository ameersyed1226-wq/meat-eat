import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useUser } from "@/contexts/UserContext";
import { useState } from "react";
import { LogOut, Trash2, ShieldCheck, Phone, User as UserIcon, X } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile/account")({
  component: AccountPage,
});

function AccountPage() {
  const { user, updateUser, logout, deleteAccount } = useUser();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name ?? "");
  const [phoneStep, setPhoneStep] = useState<"idle" | "otp">("idle");
  const [newPhone, setNewPhone] = useState(user?.phone ?? "");
  const [otp, setOtp] = useState("");
  const [confirmDel, setConfirmDel] = useState(false);

  const saveName = () => {
    if (!name.trim()) { toast.error("Name cannot be empty"); return; }
    updateUser({ name: name.trim() });
    toast.success("Name updated");
  };

  const sendOtp = () => {
    if (newPhone.trim().length < 10) { toast.error("Enter valid phone"); return; }
    toast.success("OTP sent: 1234");
    setPhoneStep("otp");
  };

  const verifyOtp = () => {
    if (otp !== "1234") { toast.error("Invalid OTP. Use 1234"); return; }
    updateUser({ phone: newPhone });
    toast.success("Phone updated");
    setPhoneStep("idle");
    setOtp("");
  };

  const doLogout = () => {
    logout();
    toast.success("Signed out");
    navigate({ to: "/" });
  };

  const doDelete = () => {
    deleteAccount();
    toast.success("Account deleted");
    navigate({ to: "/" });
  };

  return (
    <div className="px-5 pt-6">
      <h1 className="font-display text-2xl font-extrabold">Account <span className="text-gradient-gold">Settings</span></h1>
      <p className="text-sm text-muted-foreground">Manage your personal info & security</p>

      <div className="mt-5 space-y-4">
        {/* Name */}
        <div className="glass rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <UserIcon className="h-4 w-4 text-gold" /> Display name
          </div>
          <input value={name} onChange={(e) => setName(e.target.value)} className="glass w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
          <button onClick={saveName} className="mt-3 w-full rounded-xl bg-gradient-gold py-2.5 text-sm font-bold text-gold-foreground shadow-glow">Save name</button>
        </div>

        {/* Phone */}
        <div className="glass rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <Phone className="h-4 w-4 text-gold" /> Phone number
          </div>
          <input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} disabled={phoneStep === "otp"} className="glass w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 disabled:opacity-60" />
          {phoneStep === "idle" ? (
            <button onClick={sendOtp} className="mt-3 w-full rounded-xl bg-gradient-gold py-2.5 text-sm font-bold text-gold-foreground shadow-glow">Send OTP</button>
          ) : (
            <>
              <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP (1234)" inputMode="numeric" maxLength={4} className="glass mt-2 w-full rounded-xl px-4 py-3 text-center text-sm tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-gold/50" />
              <div className="mt-2 flex gap-2">
                <button onClick={() => { setPhoneStep("idle"); setOtp(""); }} className="flex-1 rounded-xl glass py-2.5 text-sm font-bold">Cancel</button>
                <button onClick={verifyOtp} className="flex-1 rounded-xl bg-gradient-gold py-2.5 text-sm font-bold text-gold-foreground shadow-glow">Verify</button>
              </div>
            </>
          )}
        </div>

        {/* Logout */}
        <button onClick={doLogout} className="glass flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 font-bold">
          <LogOut className="h-4 w-4" /> Sign out
        </button>

        {/* Delete */}
        <button onClick={() => setConfirmDel(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500/15 py-3.5 font-bold text-red-400">
          <Trash2 className="h-4 w-4" /> Delete account
        </button>

        <div className="flex items-center gap-2 rounded-2xl bg-emerald-500/10 p-3 text-xs text-emerald-300">
          <ShieldCheck className="h-4 w-4" /> Your data is stored securely on this device.
        </div>
      </div>

      {confirmDel && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center" onClick={() => setConfirmDel(false)}>
          <div className="glass w-full max-w-md rounded-3xl p-5 shadow-card animate-float-up" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-red-400">Delete account?</h2>
              <button onClick={() => setConfirmDel(false)}><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">This will permanently remove your profile, favorites, addresses and reviews. This action cannot be undone.</p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setConfirmDel(false)} className="flex-1 rounded-xl glass py-3 text-sm font-bold">Cancel</button>
              <button onClick={doDelete} className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
