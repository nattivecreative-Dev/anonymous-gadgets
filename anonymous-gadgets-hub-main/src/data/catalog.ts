export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  tag?: string;
  tone: string;
  image: string;
  videoId?: string;
  ram?: string;
  storage?: string;
  os?: string;
  screen?: string;
  gaming?: boolean;
  colors?: string[];
  processor?: string;
  battery?: string;
  camera?: string;
  sold?: number;
};

export const naira = (value: number) =>
  `₦${value.toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;

export const announcements = [
  "🔥 Flash Sale — extra 15% off checkout on selected gadgets",
  "🚚 Free nationwide delivery on orders over ₦150,000",
  "💜 New Google Pixel series now available",
  "🎮 Weekend gaming deals — consoles, chairs & monitors",
];

export const navCategories = [
  { label: "Shop", to: "/shop" },
  { label: "Phones", to: "/shop" },
  { label: "Laptops", to: "/shop" },
  { label: "Tablets", to: "/shop" },
  { label: "Gaming", to: "/shop" },
  { label: "Audio", to: "/shop" },
  { label: "Accessories", to: "/shop" },
  { label: "Smart Home", to: "/shop" },
  { label: "Deals", to: "/shop" },
];

export const heroSlides = [
  {
    eyebrow: "Google Pixel Series",
    title: "Pixel 9 Pro XL",
    subtitle: "Tensor G4 intelligence, studio-grade cameras, seven years of updates.",
    price: 1_450_000,
    oldPrice: 1_690_000,
    discount: "-14%",
    tone: "linear-gradient(130deg, oklch(0.28 0.14 295), oklch(0.5 0.2 300))",
    // Drop a file named exactly like this into public/images/hero/
    image: "/images/hero/pixel-9-pro-xl.jpg",
  },
  {
    eyebrow: "ASUS ROG",
    title: "ROG Strix G18",
    subtitle: "RTX 4080, 240Hz QHD+ panel and tri-fan cooling built for tournaments.",
    price: 3_250_000,
    oldPrice: 3_680_000,
    discount: "-12%",
    tone: "linear-gradient(130deg, oklch(0.24 0.1 280), oklch(0.55 0.19 250))",
    image: "/images/hero/rog-strix-g18.jpg",
  },
  {
    eyebrow: "Apple",
    title: "MacBook Pro M4 Max",
    subtitle: "Liquid Retina XDR, 22-hour battery and silence under full load.",
    price: 5_100_000,
    oldPrice: 5_450_000,
    discount: "-7%",
    tone: "linear-gradient(130deg, oklch(0.2 0.06 300), oklch(0.44 0.16 305))",
    image: "/images/hero/macbook-pro-m4-max.jpg",
  },
  {
    eyebrow: "PlayStation",
    title: "PS5 Pro Bundle",
    subtitle: "Two DualSense controllers, 2TB SSD and three blockbuster titles.",
    price: 1_180_000,
    oldPrice: 1_390_000,
    discount: "-15%",
    tone: "linear-gradient(130deg, oklch(0.26 0.12 265), oklch(0.6 0.2 255))",
    image: "/images/hero/ps5-pro-bundle.jpg",
  },
];

export const categories = [
  "Phones",
  "Laptops",
  "Gaming",
  "Accessories",
  "Smart Watches",
  "Audio",
  "Tablets",
  "Cameras",
  "Networking",
  "Smart Home",
];

export const brands = [
  { name: "Apple", url: "https://www.apple.com" },
  { name: "Samsung", url: "https://www.samsung.com" },
  { name: "Google Pixel", url: "https://store.google.com/category/phones" },
  { name: "Nothing", url: "https://nothing.tech" },
  { name: "OnePlus", url: "https://www.oneplus.com" },
  { name: "Xiaomi", url: "https://www.mi.com" },
  { name: "Redmi", url: "https://www.mi.com/global/redmi" },
  { name: "POCO", url: "https://www.po.co" },
  { name: "OPPO", url: "https://www.oppo.com" },
  { name: "vivo", url: "https://www.vivo.com" },
  { name: "Realme", url: "https://www.realme.com" },
  { name: "TECNO", url: "https://www.tecno-mobile.com" },
  { name: "Infinix", url: "https://www.infinixmobility.com" },
  { name: "Motorola", url: "https://www.motorola.com" },
  { name: "Honor", url: "https://www.honor.com" },
  { name: "Huawei", url: "https://consumer.huawei.com" },
  { name: "ASUS", url: "https://www.asus.com" },
  { name: "Dell", url: "https://www.dell.com" },
  { name: "HP", url: "https://www.hp.com" },
  { name: "Lenovo", url: "https://www.lenovo.com" },
  { name: "MSI", url: "https://www.msi.com" },
  { name: "Acer", url: "https://www.acer.com" },
  { name: "Razer", url: "https://www.razer.com" },
  { name: "Sony", url: "https://www.sony.com" },
  { name: "Logitech", url: "https://www.logitech.com" },
  { name: "Anker", url: "https://www.anker.com" },
  { name: "UGREEN", url: "https://www.ugreen.com" },
  { name: "JBL", url: "https://www.jbl.com" },
  { name: "Bose", url: "https://www.bose.com" },
  { name: "Beats", url: "https://www.beatsbydre.com" },
  { name: "Nintendo", url: "https://www.nintendo.com" },
  { name: "Xbox", url: "https://www.xbox.com" },
  { name: "PlayStation", url: "https://www.playstation.com" },
];

const tones = [
  "linear-gradient(140deg, oklch(0.9 0.05 300), oklch(0.82 0.08 290))",
  "linear-gradient(140deg, oklch(0.9 0.04 250), oklch(0.85 0.07 265))",
  "linear-gradient(140deg, oklch(0.93 0.03 320), oklch(0.86 0.06 300))",
  "linear-gradient(140deg, oklch(0.91 0.04 270), oklch(0.84 0.07 285))",
];

const raw: Omit<Product, "id" | "tone" | "image">[] = [
  { name: "Pixel 9 Pro XL 512GB", brand: "Google", category: "Phones",  videoId: "SkiQNRPTpLs", price: 1450000, oldPrice: 1690000, rating: 4.9, reviews: 214, inStock: true, tag: "New", ram: "16GB", storage: "512GB", os: "Android", screen: "6.8\"", colors: ["Obsidian", "Porcelain", "Hazel"], processor: "Google Tensor G4", battery: "5060mAh", camera: "50MP + 48MP + 48MP", sold: 640 },
  { name: "Pixel 9 Pro 256GB", brand: "Google", category: "Phones", price: 1180000, oldPrice: 1290000, rating: 4.8, reviews: 168, inStock: true, ram: "16GB", storage: "256GB", os: "Android", screen: "6.3\"", colors: ["Obsidian", "Rose Quartz"], processor: "Google Tensor G4", battery: "4700mAh", camera: "50MP triple", sold: 410 },
  { name: "Pixel 8a 128GB", brand: "Google", category: "Phones", price: 620000, oldPrice: 720000, rating: 4.6, reviews: 121, inStock: true, ram: "8GB", storage: "128GB", os: "Android", screen: "6.1\"", colors: ["Aloe", "Bay", "Obsidian"], processor: "Tensor G3", battery: "4492mAh", camera: "64MP dual", sold: 302 },
  { name: "Galaxy S25 Ultra 1TB", brand: "Samsung", category: "Phones", price: 1980000, oldPrice: 2150000, rating: 4.8, reviews: 388, inStock: true, tag: "Trending", ram: "16GB", storage: "1TB", os: "Android", screen: "6.9\"", colors: ["Titanium Black", "Titanium Grey", "Titanium Violet"], processor: "Snapdragon 8 Elite", battery: "5000mAh", camera: "200MP quad", sold: 880 },
  { name: "Galaxy S25+ 256GB", brand: "Samsung", category: "Phones", price: 1390000, oldPrice: 1520000, rating: 4.7, reviews: 204, inStock: true, ram: "12GB", storage: "256GB", os: "Android", screen: "6.7\"", colors: ["Navy", "Silver Shadow"], processor: "Snapdragon 8 Elite", battery: "4900mAh", camera: "50MP triple", sold: 355 },
  { name: "Galaxy Z Fold 6 512GB", brand: "Samsung", category: "Phones", price: 2650000, oldPrice: 2890000, rating: 4.6, reviews: 88, inStock: true, ram: "12GB", storage: "512GB", os: "Android", screen: "7.6\"", colors: ["Silver Shadow", "Pink"], processor: "Snapdragon 8 Gen 3", battery: "4400mAh", camera: "50MP triple", sold: 120 },
  { name: "Galaxy Tab S10 Ultra", brand: "Samsung", category: "Tablets", price: 1490000, oldPrice: 1650000, rating: 4.7, reviews: 64, inStock: true, ram: "12GB", storage: "512GB", os: "Android", screen: "14.6\"", colors: ["Moonstone Grey"], processor: "Dimensity 9300+", battery: "11200mAh", camera: "13MP dual", sold: 92 },
  { name: "iPhone 16 Pro Max 256GB", brand: "Apple", category: "Phones", price: 2340000, oldPrice: 2490000, rating: 4.9, reviews: 512, inStock: true, tag: "Best Seller", ram: "8GB", storage: "256GB", os: "iOS", screen: "6.9\"", colors: ["Desert Titanium", "Natural Titanium", "Black Titanium", "White Titanium"], processor: "A18 Pro", battery: "4685mAh", camera: "48MP Fusion triple", sold: 1240 },
  { name: "iPhone 16 128GB", brand: "Apple", category: "Phones", videoId: "FF9S9NnnH3s", price: 1420000, oldPrice: 1560000, rating: 4.8, reviews: 366, inStock: true, ram: "8GB", storage: "128GB", os: "iOS", screen: "6.1\"", colors: ["Ultramarine", "Teal", "Pink", "Black"], processor: "A18", battery: "3561mAh", camera: "48MP dual", sold: 720 },
  { name: "iPad Pro 13 M4 512GB", brand: "Apple", category: "Tablets", videoId: "O5ukPUmM4fU", price: 2180000, oldPrice: 2350000, rating: 4.9, reviews: 143, inStock: true, ram: "16GB", storage: "512GB", os: "iPadOS", screen: "13\"", colors: ["Space Black", "Silver"], processor: "Apple M4", battery: "38.99Wh", camera: "12MP", sold: 210 },
  { name: "Apple Watch Ultra 2", brand: "Apple", category: "Smart Watches", price: 890000, oldPrice: 960000, rating: 4.8, reviews: 231, inStock: true, storage: "64GB", os: "watchOS", screen: "49mm", colors: ["Natural Titanium", "Black Titanium"], processor: "S9 SiP", battery: "36 hours", sold: 340 },
  { name: "AirPods Pro 3", brand: "Apple", category: "Audio", price: 385000, oldPrice: 429000, rating: 4.8, reviews: 512, inStock: true, colors: ["White"], battery: "30h with case", sold: 980 },
  { name: "MacBook Pro 16 M4 Max", brand: "Apple", category: "Laptops", price: 5100000, oldPrice: 5450000, rating: 5, reviews: 129, inStock: true, tag: "Featured", ram: "36GB", storage: "1TB", os: "macOS", screen: "16\"", colors: ["Space Black", "Silver"], processor: "Apple M4 Max", battery: "22 hours", sold: 180 },
  { name: "MacBook Air 15 M4", brand: "Apple", category: "Laptops", price: 2290000, oldPrice: 2450000, rating: 4.9, reviews: 187, inStock: true, ram: "16GB", storage: "512GB", os: "macOS", screen: "15\"", colors: ["Midnight", "Starlight", "Sky Blue"], processor: "Apple M4", battery: "18 hours", sold: 430 },
  { name: "Nothing Phone (3)", brand: "Nothing", category: "Phones", price: 780000, oldPrice: 895000, rating: 4.6, reviews: 96, inStock: true, ram: "12GB", storage: "256GB", os: "Android", screen: "6.7\"", colors: ["Black", "White"], processor: "Snapdragon 8s Gen 3", battery: "5000mAh", camera: "50MP triple", sold: 210 },
  { name: "Nothing Ear (a)", brand: "Nothing", category: "Audio", price: 118000, oldPrice: 139000, rating: 4.5, reviews: 174, inStock: true, colors: ["Yellow", "Black", "White"], battery: "42h with case", sold: 380 },
  { name: "OnePlus 13 512GB", brand: "OnePlus", category: "Phones", price: 1150000, oldPrice: 1280000, rating: 4.7, reviews: 142, inStock: true, ram: "16GB", storage: "512GB", os: "Android", screen: "6.82\"", colors: ["Midnight Ocean", "Black Eclipse"], processor: "Snapdragon 8 Elite", battery: "6000mAh", camera: "50MP Hasselblad triple", sold: 260 },
  { name: "OnePlus Nord 4", brand: "OnePlus", category: "Phones", price: 520000, oldPrice: 590000, rating: 4.4, reviews: 88, inStock: true, ram: "12GB", storage: "256GB", os: "Android", screen: "6.74\"", colors: ["Mercurial Silver", "Obsidian Midnight"], processor: "Snapdragon 7+ Gen 3", battery: "5500mAh", camera: "50MP dual", sold: 190 },
  { name: "Xiaomi 15 Ultra", brand: "Xiaomi", category: "Phones", price: 1290000, oldPrice: 1420000, rating: 4.7, reviews: 118, inStock: true, ram: "16GB", storage: "512GB", os: "Android", screen: "6.73\"", colors: ["Black", "White", "Silver Chrome"], processor: "Snapdragon 8 Elite", battery: "5410mAh", camera: "50MP Leica quad", sold: 175 },
  { name: "Redmi Note 14 Pro+", brand: "Redmi", category: "Phones", price: 385000, oldPrice: 440000, rating: 4.5, reviews: 264, inStock: true, ram: "12GB", storage: "256GB", os: "Android", screen: "6.67\"", colors: ["Midnight Black", "Aurora Purple"], processor: "Snapdragon 7s Gen 3", battery: "5110mAh", camera: "200MP triple", sold: 640 },
  { name: "Redmi Pad Pro 12.1", brand: "Redmi", category: "Tablets", price: 320000, oldPrice: 370000, rating: 4.4, reviews: 96, inStock: true, ram: "8GB", storage: "256GB", os: "Android", screen: "12.1\"", colors: ["Graphite Grey"], processor: "Snapdragon 7s Gen 2", battery: "10000mAh", sold: 140 },
  { name: "TECNO Phantom V Fold 2", brand: "TECNO", category: "Phones", price: 890000, oldPrice: 1020000, rating: 4.3, reviews: 74, inStock: true, ram: "12GB", storage: "512GB", os: "Android", screen: "7.85\"", colors: ["Rippling Blue"], processor: "Dimensity 9000+", battery: "5750mAh", camera: "50MP triple", sold: 88 },
  { name: "TECNO Camon 30 Premier", brand: "TECNO", category: "Phones", price: 420000, oldPrice: 480000, rating: 4.3, reviews: 132, inStock: true, ram: "12GB", storage: "512GB", os: "Android", screen: "6.77\"", colors: ["Alps Snow", "Basaltic Dark"], processor: "Dimensity 8200 Ultra", battery: "5000mAh", camera: "50MP triple", sold: 260 },
  { name: "Infinix Zero 40 5G", brand: "Infinix", category: "Phones", price: 310000, oldPrice: 365000, rating: 4.2, reviews: 148, inStock: true, ram: "12GB", storage: "256GB", os: "Android", screen: "6.78\"", colors: ["Rock Black", "Violet Garden"], processor: "Dimensity 8200 Ultra", battery: "5000mAh", camera: "108MP triple", sold: 320 },
  { name: "Infinix Note 40 Pro+", brand: "Infinix", category: "Phones", price: 265000, oldPrice: 299000, rating: 4.1, reviews: 210, inStock: true, ram: "12GB", storage: "256GB", os: "Android", screen: "6.78\"", colors: ["Obsidian Black", "Titan Gold"], processor: "Dimensity 7020", battery: "4600mAh", camera: "108MP triple", sold: 480 },
  { name: "ROG Strix G18 RTX 4080", brand: "ASUS", category: "Laptops", price: 3250000, oldPrice: 3680000, rating: 4.8, reviews: 74, inStock: true, tag: "Hot", ram: "32GB", storage: "2TB", os: "Windows", screen: "18\"", gaming: true, colors: ["Eclipse Grey"], processor: "Intel Core i9-14900HX", battery: "90Wh", sold: 96 },
  { name: "ASUS Zenbook 14 OLED", brand: "ASUS", category: "Laptops", price: 1490000, oldPrice: 1650000, rating: 4.6, reviews: 58, inStock: true, ram: "16GB", storage: "512GB", os: "Windows", screen: "14\"", colors: ["Ponder Blue"], processor: "Intel Core Ultra 7", battery: "75Wh", sold: 132 },
  { name: "ROG Ally X Handheld", brand: "ASUS", category: "Gaming", price: 880000, oldPrice: 990000, rating: 4.6, reviews: 112, inStock: true, ram: "24GB", storage: "1TB", os: "Windows", screen: "7\"", gaming: true, colors: ["Black"], processor: "Ryzen Z1 Extreme", battery: "80Wh", sold: 154 },
  { name: "Dell XPS 14 OLED", brand: "Dell", category: "Laptops", price: 2450000, oldPrice: 2690000, rating: 4.6, reviews: 44, inStock: false, ram: "32GB", storage: "1TB", os: "Windows", screen: "14\"", colors: ["Platinum", "Graphite"], processor: "Intel Core Ultra 7", battery: "70Wh", sold: 64 },
  { name: "Dell Alienware m18 R2", brand: "Dell", category: "Laptops", price: 3890000, oldPrice: 4250000, rating: 4.7, reviews: 39, inStock: true, ram: "32GB", storage: "2TB", os: "Windows", screen: "18\"", gaming: true, colors: ["Dark Metallic Moon"], processor: "Intel Core i9-14900HX", battery: "97Wh", sold: 41 },
  { name: "Lenovo Legion Pro 7i Gen 9", brand: "Lenovo", category: "Laptops", price: 2890000, oldPrice: 3150000, rating: 4.7, reviews: 61, inStock: true, ram: "32GB", storage: "1TB", os: "Windows", screen: "16\"", gaming: true, colors: ["Eclipse Black"], processor: "Intel Core i9-14900HX", battery: "99.9Wh", sold: 78 },
  { name: "Lenovo Yoga Slim 7x", brand: "Lenovo", category: "Laptops", price: 1580000, oldPrice: 1720000, rating: 4.5, reviews: 52, inStock: true, ram: "16GB", storage: "512GB", os: "Windows", screen: "14.5\"", colors: ["Cosmic Blue"], processor: "Snapdragon X Elite", battery: "70Wh", sold: 110 },
  { name: "HP Omen 16 RTX 4070", brand: "HP", category: "Laptops", price: 2150000, oldPrice: 2390000, rating: 4.5, reviews: 47, inStock: true, ram: "16GB", storage: "1TB", os: "Windows", screen: "16\"", gaming: true, colors: ["Shadow Black"], processor: "AMD Ryzen 9 7940HS", battery: "83Wh", sold: 69 },
  { name: "HP Spectre x360 14", brand: "HP", category: "Laptops", price: 1890000, oldPrice: 2050000, rating: 4.6, reviews: 36, inStock: true, ram: "16GB", storage: "1TB", os: "Windows", screen: "14\"", colors: ["Nightfall Black", "Slate Blue"], processor: "Intel Core Ultra 7", battery: "68Wh", sold: 58 },
  { name: "MSI Titan 18 HX", brand: "MSI", category: "Laptops", price: 5450000, oldPrice: 5890000, rating: 4.8, reviews: 22, inStock: true, ram: "64GB", storage: "4TB", os: "Windows", screen: "18\"", gaming: true, colors: ["Core Black"], processor: "Intel Core i9-14900HX", battery: "99.9Wh", sold: 18 },
  { name: "MSI Katana 15 RTX 4060", brand: "MSI", category: "Laptops", price: 1490000, oldPrice: 1680000, rating: 4.4, reviews: 91, inStock: true, ram: "16GB", storage: "512GB", os: "Windows", screen: "15.6\"", gaming: true, colors: ["Black"], processor: "Intel Core i7-13620H", battery: "53.5Wh", sold: 156 },
  { name: "Acer Predator Helios Neo 16", brand: "Acer", category: "Laptops", price: 1990000, oldPrice: 2240000, rating: 4.5, reviews: 66, inStock: true, ram: "16GB", storage: "1TB", os: "Windows", screen: "16\"", gaming: true, colors: ["Abyssal Black"], processor: "Intel Core i7-14650HX", battery: "90Wh", sold: 84 },
  { name: "Acer Swift Go 14 OLED", brand: "Acer", category: "Laptops", price: 1120000, oldPrice: 1250000, rating: 4.3, reviews: 41, inStock: true, ram: "16GB", storage: "512GB", os: "Windows", screen: "14\"", colors: ["Steel Grey"], processor: "Intel Core Ultra 5", battery: "65Wh", sold: 72 },
  { name: "PlayStation 5 Pro 2TB", brand: "Sony", category: "Gaming", price: 1180000, oldPrice: 1390000, rating: 4.9, reviews: 302, inStock: true, tag: "Bundle", storage: "2TB", gaming: true, colors: ["White"], processor: "Custom AMD Zen 2", sold: 620 },
  { name: "Sony WH-1000XM6 Headphones", brand: "Sony", category: "Audio", price: 620000, oldPrice: 720000, rating: 4.9, reviews: 421, inStock: true, tag: "Editor\u2019s Pick", colors: ["Black", "Platinum Silver", "Midnight Blue"], battery: "40 hours", sold: 910 },
  { name: "Sony Alpha a7 IV Body", brand: "Sony", category: "Cameras", price: 3250000, oldPrice: 3480000, rating: 4.9, reviews: 58, inStock: true, colors: ["Black"], camera: "33MP full-frame", battery: "580 shots", sold: 40 },
  { name: "Logitech MX Master 4", brand: "Logitech", category: "Accessories", price: 148000, oldPrice: 172000, rating: 4.8, reviews: 388, inStock: true, colors: ["Graphite", "Pale Grey"], battery: "70 days", sold: 1120 },
  { name: "Logitech G Pro X Superlight 2", brand: "Logitech", category: "Gaming", price: 168000, oldPrice: 189000, rating: 4.8, reviews: 246, inStock: true, gaming: true, colors: ["Black", "White", "Magenta"], battery: "95 hours", sold: 540 },
  { name: "JBL Charge 6 Speaker", brand: "JBL", category: "Audio", price: 165000, oldPrice: 189000, rating: 4.7, reviews: 312, inStock: true, colors: ["Black", "Blue", "Camo"], battery: "24 hours", sold: 700 },
  { name: "JBL Tour One M3", brand: "JBL", category: "Audio", price: 288000, oldPrice: 329000, rating: 4.6, reviews: 128, inStock: true, colors: ["Black", "Latte"], battery: "70 hours", sold: 210 },
  { name: "Anker 737 Power Bank", brand: "Anker", category: "Accessories", price: 165000, oldPrice: 195000, rating: 4.8, reviews: 655, inStock: true, colors: ["Black"], battery: "24000mAh", sold: 1480 },
  { name: "Anker Prime 250W Charger", brand: "Anker", category: "Accessories", price: 132000, oldPrice: 158000, rating: 4.7, reviews: 214, inStock: true, colors: ["Black", "White"], sold: 460 },
  { name: "UGREEN Nexode 300W GaN", brand: "UGREEN", category: "Accessories", price: 118000, oldPrice: 142000, rating: 4.6, reviews: 176, inStock: true, colors: ["Space Grey"], sold: 380 },
  { name: "UGREEN NASync DXP4800", brand: "UGREEN", category: "Networking", price: 780000, oldPrice: 860000, rating: 4.5, reviews: 42, inStock: false, ram: "8GB", storage: "4-Bay", colors: ["Grey"], processor: "Intel N100", sold: 26 },
];

export const products: Product[] = raw.map((p, i) => {
  const id = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return {
    ...p,
    id,
    tone: tones[i % tones.length]!,
    // Drop a file named exactly like this into public/images/products/
    // e.g. public/images/products/pixel-9-pro-xl-512gb.jpg
    // If the file doesn't exist yet, the colored placeholder shows instead.
    image: `/images/products/${id}.jpg`,
  };
});