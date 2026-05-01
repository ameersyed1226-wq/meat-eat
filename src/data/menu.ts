import pizza from "@/assets/cat-pizza.jpg";
import burger from "@/assets/cat-burger.jpg";
import snacks from "@/assets/cat-snacks.jpg";
import chicken from "@/assets/cat-chicken.jpg";
import wraps from "@/assets/cat-wraps.jpg";
import rice from "@/assets/cat-rice.jpg";
import beverages from "@/assets/cat-beverages.jpg";
import dessert from "@/assets/cat-dessert.jpg";

export type Category = {
  id: string;
  name: string;
  emoji: string;
  image: string;
};

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  desc: string;
  veg: boolean;
  rating: number;
  popular?: boolean;
};

export const categories: Category[] = [
  { id: "pizza", name: "Pizza", emoji: "🍕", image: pizza },
  { id: "burgers", name: "Burgers", emoji: "🍔", image: burger },
  { id: "snacks", name: "Snacks", emoji: "🍟", image: snacks },
  { id: "chicken", name: "Fried Chicken", emoji: "🍗", image: chicken },
  { id: "wraps", name: "Wraps & Rolls", emoji: "🌯", image: wraps },
  { id: "rice", name: "Rice & Noodles", emoji: "🍚", image: rice },
  { id: "beverages", name: "Beverages", emoji: "🥤", image: beverages },
  { id: "dessert", name: "Desserts", emoji: "🍨", image: dessert },
  { id: "combos", name: "Combos", emoji: "🍱", image: chicken },
];

const I = (cat: string, image: string, items: Array<[string, number, string, boolean?, boolean?]>): MenuItem[] =>
  items.map(([name, price, desc, veg = false, popular = false]) => ({
    id: `${cat}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    name,
    price,
    category: cat,
    image,
    desc,
    veg: !!veg,
    rating: 4 + ((name.length * 7) % 6) / 10,
    popular,
  }));

export const items: MenuItem[] = [
  ...I("pizza", pizza, [
    ["Margherita Pizza", 149, "Classic mozzarella & tomato basil", true],
    ["Veg Pizza", 179, "Loaded with fresh garden veggies", true],
    ["Chicken Pizza", 219, "Tender chicken with melted cheese", false, true],
    ["Chicken Sausage Pizza", 249, "Smoky chicken sausage & herbs", false],
    ["Chicken Tikka Pizza", 269, "Spicy tikka with onion & peppers", false, true],
    ["Spicy Chicken Pizza", 259, "Fiery sauce + jalapeños", false],
    ["Cheese Burst Pizza", 299, "Triple cheese explosion", true, true],
  ]),
  ...I("burgers", burger, [
    ["Veg Burger", 79, "Crispy veggie patty, secret sauce", true],
    ["Chicken Burger", 109, "Juicy chicken patty + mayo", false, true],
    ["Chicken Cheese Burger", 129, "Cheesy melt + chicken", false, true],
    ["Double Chicken Burger", 169, "Two patties of pure joy", false],
    ["Zinger Burger", 149, "Spicy crispy zinger", false, true],
    ["Veg Cheese Burger", 99, "Cheesy veg classic", true],
  ]),
  ...I("snacks", snacks, [
    ["French Fries", 79, "Crispy golden fries", true, true],
    ["Peri Peri Fries", 99, "Tossed in peri peri", true],
    ["Chicken Nuggets", 129, "8 pieces, dip included", false],
    ["Chicken Popcorn", 139, "Bite-size crispy chicken", false, true],
    ["Chicken Wings", 179, "Buffalo style wings", false],
    ["Chicken Strips", 149, "Tender breaded strips", false],
  ]),
  ...I("chicken", chicken, [
    ["Fried Chicken (1 Pc)", 89, "Single crispy piece", false],
    ["Fried Chicken (2 Pc)", 159, "Two crispy pieces", false, true],
    ["Hot & Crispy Chicken", 179, "Spicy crunchy crust", false, true],
    ["Spicy Fried Chicken", 189, "Extra fire", false],
    ["Chicken Bucket (4 Pc)", 349, "Family favorite", false, true],
    ["Chicken Bucket (8 Pc)", 649, "Ultimate bucket", false],
  ]),
  ...I("wraps", wraps, [
    ["Veg Wrap", 89, "Veggies in soft tortilla", true],
    ["Chicken Wrap", 119, "Grilled chicken + sauce", false, true],
    ["Chicken Tikka Roll", 139, "Tandoori tikka roll", false],
    ["Egg Roll", 79, "Classic street style", false],
  ]),
  ...I("rice", rice, [
    ["Chicken Fried Rice", 159, "Wok-tossed with chicken", false, true],
    ["Egg Fried Rice", 129, "Loaded with egg", false],
    ["Veg Fried Rice", 119, "Fresh veggie rice", true],
    ["Chicken Noodles", 149, "Hakka style noodles", false, true],
    ["Egg Noodles", 119, "Classic egg hakka", false],
    ["Veg Noodles", 99, "Veggie hakka noodles", true],
  ]),
  ...I("beverages", beverages, [
    ["Pepsi", 40, "Chilled 250 ml", true],
    ["Coca Cola", 40, "Chilled 250 ml", true, true],
    ["Sprite", 40, "Chilled 250 ml", true],
    ["Mineral Water", 20, "1 L bottled", true],
  ]),
  ...I("dessert", dessert, [
    ["Vanilla Ice Cream", 69, "Creamy vanilla scoop", true],
    ["Choco Sundae", 99, "Chocolate drizzle delight", true, true],
  ]),
  ...I("combos", chicken, [
    ["Burger + Fries + Drink", 199, "The classic combo", false, true],
    ["Chicken Combo Meal", 299, "Chicken + rice + drink", false, true],
    ["Bucket Combo", 499, "Bucket + fries + 2 drinks", false],
    ["Family Pack Meal", 899, "Feast for 4", false, true],
  ]),
];

export const reviews = [
  { name: "Arjun R.", rating: 5, text: "The chicken bucket is unreal — crispy outside, juicy inside. Best in Chidambaram!", time: "2 days ago" },
  { name: "Priya S.", rating: 4, text: "Loved the cheese burst pizza. Cozy place, quick service.", time: "5 days ago" },
  { name: "Mohammed K.", rating: 5, text: "Zinger burger is fire 🔥 Worth every rupee.", time: "1 week ago" },
  { name: "Divya M.", rating: 4, text: "Great family spot. Combos are value for money.", time: "2 weeks ago" },
];
