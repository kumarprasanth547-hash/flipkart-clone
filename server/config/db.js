import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'store.json');

// Initial seed products
const initialProducts = [
  {
    id: "m1",
    title: "Apple iPhone 16 Pro Max (Desert Titanium, 256 GB)",
    brand: "Apple",
    category: "smartphones",
    price: 144900,
    originalPrice: 154900,
    rating: 4.8,
    ratingsCount: 14250,
    reviewsCount: 1840,
    discountPercentage: 6,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80",
    description: "iPhone 16 Pro Max powered by the A18 Pro chip. Features Grade 5 Titanium design and 48MP Fusion Camera."
  },
  {
    id: "m2",
    title: "Samsung Galaxy S25 Ultra 5G (Titanium Gray, 256 GB)",
    brand: "Samsung",
    category: "smartphones",
    price: 129999,
    originalPrice: 144999,
    rating: 4.7,
    ratingsCount: 9820,
    reviewsCount: 1120,
    discountPercentage: 10,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=80",
    description: "Unleash ultimate performance with Galaxy AI, Snapdragon 8 Elite, 200MP camera, and built-in S Pen."
  },
  {
    id: "m3",
    title: "OnePlus 13 5G (Emerald Green, 512 GB) (16 GB RAM)",
    brand: "OnePlus",
    category: "smartphones",
    price: 69999,
    originalPrice: 75999,
    rating: 4.6,
    ratingsCount: 6540,
    reviewsCount: 890,
    discountPercentage: 8,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80",
    description: "Co-developed with Hasselblad. Power through your day with 6000mAh battery and 100W SUPERVOOC charging."
  },
  {
    id: "m4",
    title: "Google Pixel 9 Pro 5G (Obsidian, 128 GB)",
    brand: "Google",
    category: "smartphones",
    price: 109999,
    originalPrice: 119999,
    rating: 4.5,
    ratingsCount: 3200,
    reviewsCount: 410,
    discountPercentage: 8,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
    description: "Built for Gemini AI with Tensor G4 processor and the best camera experience on Android."
  },
  {
    id: "m5",
    title: "Nothing Phone (2a) Plus 5G (Grey, 256 GB)",
    brand: "Nothing",
    category: "smartphones",
    price: 27999,
    originalPrice: 31999,
    rating: 4.4,
    ratingsCount: 18900,
    reviewsCount: 2310,
    discountPercentage: 12,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&auto=format&fit=crop&q=80",
    description: "Translucent design with custom Glyph Interface, Dimensity 7350 Pro 5G."
  },
  {
    id: "e1",
    title: "Apple MacBook Pro 16 M3 Max (Space Black, 36 GB RAM, 1 TB SSD)",
    brand: "Apple",
    category: "laptops",
    price: 349900,
    originalPrice: 399900,
    rating: 4.9,
    ratingsCount: 3200,
    reviewsCount: 450,
    discountPercentage: 12,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
    description: "M3 Max chip drives extreme performance for pro workflows. Liquid Retina XDR display."
  },
  {
    id: "e2",
    title: "Dell XPS 15 Intel Core i9 13th Gen (32 GB RAM, 1 TB SSD, RTX 4060)",
    brand: "Dell",
    category: "laptops",
    price: 219990,
    originalPrice: 249990,
    rating: 4.7,
    ratingsCount: 1850,
    reviewsCount: 230,
    discountPercentage: 12,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80",
    description: "15.6 inch 3.5K OLED Touch display, CNC machined aluminum chassis."
  },
  {
    id: "e3",
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    brand: "Sony",
    category: "laptops",
    price: 29990,
    originalPrice: 34990,
    rating: 4.8,
    ratingsCount: 24500,
    reviewsCount: 3100,
    discountPercentage: 14,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    description: "Industry leading noise canceling with Auto NC Optimizer and crystal clear hands-free calling."
  },
  {
    id: "f1",
    title: "Ruffles Floral Printed Summer Midi Dress",
    brand: "FabAlley",
    category: "fashion",
    price: 1299,
    originalPrice: 2499,
    rating: 4.5,
    ratingsCount: 5400,
    reviewsCount: 620,
    discountPercentage: 48,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80",
    description: "Elegant floral print ruffle dress with breathable summer fabric."
  },
  {
    id: "f2",
    title: "Court Sneakers Blue Mesh Running Shoes for Men",
    brand: "Puma",
    category: "fashion",
    price: 2499,
    originalPrice: 4999,
    rating: 4.6,
    ratingsCount: 8900,
    reviewsCount: 1120,
    discountPercentage: 50,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
    description: "High-performance athletic running shoes with responsive cushioning."
  },
  {
    id: "b1",
    title: "Korean Butterfly Gold Plated Chain Necklace Set",
    brand: "Zaveri Pearls",
    category: "beauty",
    price: 499,
    originalPrice: 1999,
    rating: 4.7,
    ratingsCount: 12400,
    reviewsCount: 1850,
    discountPercentage: 75,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
    description: "Exquisite Korean minimal butterfly gold pendant necklace and matching ear studs."
  },
  {
    id: "b2",
    title: "MAC Matte Lipstick (Ruby Woo Red, 3g)",
    brand: "MAC",
    category: "beauty",
    price: 1950,
    originalPrice: 2200,
    rating: 4.8,
    ratingsCount: 31000,
    reviewsCount: 4200,
    discountPercentage: 11,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&auto=format&fit=crop&q=80",
    description: "Iconic matte red lipstick with long-wearing color payoff."
  }
];

const initialUsers = [
  { id: "usr_1", username: "admin", password: "123", name: "Admin User", role: "admin", createdAt: new Date().toISOString() },
  { id: "usr_2", username: "demo", password: "123", name: "Demo Customer", role: "user", createdAt: new Date().toISOString() }
];

const initialOrders = [
  {
    id: "FK-849201",
    date: new Date().toLocaleDateString(),
    itemTitle: "IndiGo 6E-2041 Flight (DEL ➔ BOM)",
    amount: 4499,
    status: "Confirmed 🟢",
    type: "flight",
    customer: "Demo Customer",
    username: "demo"
  },
  {
    id: "FK-739102",
    date: new Date().toLocaleDateString(),
    itemTitle: "Apple iPhone 16 Pro Max (Desert Titanium, 256 GB)",
    amount: 144900,
    status: "Out for Delivery 🚚",
    type: "product",
    customer: "Demo Customer",
    username: "demo"
  }
];

const initialFlights = [
  { id: "FL-101", airline: "IndiGo", flightNo: "6E-2041", from: "DEL", to: "BOM", departure: "06:00", arrival: "08:15", duration: "2h 15m", price: 4499, seatsAvailable: 18 },
  { id: "FL-102", airline: "Air India", flightNo: "AI-805", from: "DEL", to: "BOM", departure: "09:30", arrival: "11:50", duration: "2h 20m", price: 5299, seatsAvailable: 12 },
  { id: "FL-103", airline: "Vistara", flightNo: "UK-993", from: "DEL", to: "BLR", departure: "14:10", arrival: "16:55", duration: "2h 45m", price: 6199, seatsAvailable: 9 },
  { id: "FL-104", airline: "Akasa Air", flightNo: "QP-1102", from: "BOM", to: "BLR", departure: "18:00", arrival: "19:40", duration: "1h 40m", price: 3899, seatsAvailable: 24 }
];

// Helper to ensure database store exists
const initDb = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    const defaultData = {
      users: initialUsers,
      products: initialProducts,
      orders: initialOrders,
      flights: initialFlights,
      carts: {},
      wishlists: {}
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
};

export const readDb = () => {
  initDb();
  try {
    const content = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading database store:", err);
    return { users: [], products: [], orders: [], flights: [], carts: {}, wishlists: {} };
  }
};

export const writeDb = (data) => {
  initDb();
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error("Error writing to database store:", err);
    return false;
  }
};
