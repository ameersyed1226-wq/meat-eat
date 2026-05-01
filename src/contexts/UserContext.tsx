import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type User = {
  name: string;
  phone: string;
  email: string;
  avatar: string;
  joinedAt: number;
};

export type Address = {
  id: string;
  label: "Home" | "Work" | "Other";
  line: string;
  city: string;
  pincode: string;
};

export type Order = {
  id: string;
  date: number;
  total: number;
  status: "Delivered" | "Cancelled" | "Out for Delivery";
  payment: "UPI" | "Cash" | "Card";
  items: { name: string; qty: number; price: number }[];
};

export type Review = {
  id: string;
  itemName: string;
  rating: number;
  comment: string;
  date: number;
};

export type Notification = {
  id: string;
  type: "order" | "offer" | "system";
  title: string;
  body: string;
  date: number;
  read: boolean;
};

export type Settings = {
  darkMode: boolean;
  notifications: boolean;
  language: "English" | "Tamil";
};

type UserCtx = {
  user: User | null;
  isAuthed: boolean;
  login: (u: Partial<User>) => void;
  logout: () => void;
  updateUser: (u: Partial<User>) => void;
  deleteAccount: () => void;

  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;

  addresses: Address[];
  addAddress: (a: Omit<Address, "id">) => void;
  updateAddress: (id: string, a: Partial<Address>) => void;
  removeAddress: (id: string) => void;

  orders: Order[];

  reviews: Review[];
  addReview: (r: Omit<Review, "id" | "date">) => void;
  updateReview: (id: string, r: Partial<Review>) => void;
  removeReview: (id: string) => void;

  notifications: Notification[];
  markAllRead: () => void;

  settings: Settings;
  updateSettings: (s: Partial<Settings>) => void;

  totalSpent: number;
};

const Ctx = createContext<UserCtx | null>(null);
const K = (k: string) => `meateat:${k}`;

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(K(key));
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const seedOrders: Order[] = [
  {
    id: "ME10248",
    date: Date.now() - 1000 * 60 * 60 * 24 * 2,
    total: 478,
    status: "Delivered",
    payment: "UPI",
    items: [
      { name: "Chicken Bucket (4 Pc)", qty: 1, price: 349 },
      { name: "Coca Cola", qty: 2, price: 40 },
      { name: "French Fries", qty: 1, price: 79 },
    ],
  },
  {
    id: "ME10231",
    date: Date.now() - 1000 * 60 * 60 * 24 * 7,
    total: 268,
    status: "Delivered",
    payment: "Cash",
    items: [
      { name: "Zinger Burger", qty: 1, price: 149 },
      { name: "Chicken Wrap", qty: 1, price: 119 },
    ],
  },
  {
    id: "ME10199",
    date: Date.now() - 1000 * 60 * 60 * 24 * 18,
    total: 199,
    status: "Cancelled",
    payment: "UPI",
    items: [{ name: "Burger + Fries + Drink", qty: 1, price: 199 }],
  },
];

const seedNotifications: Notification[] = [
  { id: "n1", type: "order", title: "Order Delivered", body: "Your order #ME10248 was delivered. Enjoy!", date: Date.now() - 1000 * 60 * 60 * 24 * 2, read: false },
  { id: "n2", type: "offer", title: "Weekend Offer 🔥", body: "Flat 20% off on all Buckets this weekend.", date: Date.now() - 1000 * 60 * 60 * 12, read: false },
  { id: "n3", type: "system", title: "Welcome to Meat & Eat", body: "Thanks for joining. Explore the menu and enjoy!", date: Date.now() - 1000 * 60 * 60 * 36, read: true },
];

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<Settings>({ darkMode: true, notifications: true, language: "English" });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(load<User | null>("user", null));
    setFavorites(load<string[]>("favorites", []));
    setAddresses(
      load<Address[]>("addresses", [
        { id: "a1", label: "Home", line: "12, Bharathi Street, Annamalai Nagar", city: "Chidambaram", pincode: "608002" },
      ])
    );
    setOrders(load<Order[]>("orders", seedOrders));
    setReviews(
      load<Review[]>("reviews", [
        { id: "r1", itemName: "Chicken Bucket (4 Pc)", rating: 5, comment: "Crispy and juicy. Best in town!", date: Date.now() - 1000 * 60 * 60 * 24 * 3 },
      ])
    );
    setNotifications(load<Notification[]>("notifications", seedNotifications));
    setSettings(load<Settings>("settings", { darkMode: true, notifications: true, language: "English" }));
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) localStorage.setItem(K("user"), JSON.stringify(user)); }, [user, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(K("favorites"), JSON.stringify(favorites)); }, [favorites, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(K("addresses"), JSON.stringify(addresses)); }, [addresses, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(K("orders"), JSON.stringify(orders)); }, [orders, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(K("reviews"), JSON.stringify(reviews)); }, [reviews, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(K("notifications"), JSON.stringify(notifications)); }, [notifications, hydrated]);
  useEffect(() => { if (hydrated) localStorage.setItem(K("settings"), JSON.stringify(settings)); }, [settings, hydrated]);

  const login: UserCtx["login"] = (u) => {
    const next: User = {
      name: u.name ?? "Foodie Friend",
      phone: u.phone ?? "+91 90000 00000",
      email: u.email ?? "guest@meateat.app",
      avatar: u.avatar ?? `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(u.name ?? "Foodie")}&backgroundColor=ffd700&textColor=0d0a08`,
      joinedAt: Date.now(),
    };
    setUser(next);
  };

  const logout = () => setUser(null);
  const updateUser: UserCtx["updateUser"] = (u) => setUser((p) => (p ? { ...p, ...u } : p));
  const deleteAccount = () => {
    setUser(null);
    setFavorites([]);
    setAddresses([]);
    setReviews([]);
  };

  const toggleFavorite = (id: string) =>
    setFavorites((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const isFavorite = (id: string) => favorites.includes(id);

  const addAddress: UserCtx["addAddress"] = (a) =>
    setAddresses((p) => [...p, { ...a, id: `a${Date.now()}` }]);
  const updateAddress: UserCtx["updateAddress"] = (id, a) =>
    setAddresses((p) => p.map((x) => (x.id === id ? { ...x, ...a } : x)));
  const removeAddress = (id: string) => setAddresses((p) => p.filter((x) => x.id !== id));

  const addReview: UserCtx["addReview"] = (r) =>
    setReviews((p) => [{ ...r, id: `r${Date.now()}`, date: Date.now() }, ...p]);
  const updateReview: UserCtx["updateReview"] = (id, r) =>
    setReviews((p) => p.map((x) => (x.id === id ? { ...x, ...r } : x)));
  const removeReview = (id: string) => setReviews((p) => p.filter((x) => x.id !== id));

  const markAllRead = () => setNotifications((p) => p.map((n) => ({ ...n, read: true })));
  const updateSettings: UserCtx["updateSettings"] = (s) => setSettings((p) => ({ ...p, ...s }));

  const totalSpent = useMemo(
    () => orders.filter((o) => o.status === "Delivered").reduce((s, o) => s + o.total, 0),
    [orders]
  );

  const value: UserCtx = {
    user, isAuthed: !!user, login, logout, updateUser, deleteAccount,
    favorites, toggleFavorite, isFavorite,
    addresses, addAddress, updateAddress, removeAddress,
    orders,
    reviews, addReview, updateReview, removeReview,
    notifications, markAllRead,
    settings, updateSettings,
    totalSpent,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useUser = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useUser must be used within UserProvider");
  return c;
};
