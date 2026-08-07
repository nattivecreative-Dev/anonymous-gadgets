import { products, brands, type Product } from "./catalog";

export const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const productsByBrand = (brand: string) =>
  products.filter((p) => slugify(p.brand) === slugify(brand));

export const relatedProducts = (product: Product, count = 5) =>
  products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const score = (x: Product) =>
        (x.category === product.category ? 2 : 0) + (x.brand === product.brand ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, count);

export const bestSellers = (list: Product[] = products, count = 5) =>
  [...list].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0)).slice(0, count);

export const discountOf = (p: Product) =>
  p.oldPrice ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

/* ---------------------------------- brands --------------------------------- */

export type BrandInfo = {
  name: string;
  slug: string;
  url: string;
  tagline: string;
  about: string;
  founded: string;
  origin: string;
  guide: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  news: { title: string; date: string; excerpt: string }[];
};

const brandCopy: Record<string, { tagline: string; about: string; founded: string; origin: string }> = {
  Apple: {
    tagline: "Silicon, software and design in one sealed loop",
    about:
      "Apple builds the tightest hardware–software integration in consumer technology. From A-series and M-series silicon to iOS, iPadOS and macOS, every Apple device sold at Anonymous Gadgets is factory-sealed, region-unlocked where applicable, and covered by verified warranty.",
    founded: "1976",
    origin: "Cupertino, USA",
  },
  Samsung: {
    tagline: "Displays, foldables and flagship Android at full scale",
    about:
      "Samsung manufactures its own panels, memory and chipsets, which is why Galaxy flagships consistently lead on display quality and camera versatility. We stock the S-series, Z foldables and Tab line with Nigerian warranty support.",
    founded: "1938",
    origin: "Suwon, South Korea",
  },
  Google: {
    tagline: "Computational photography and seven years of updates",
    about:
      "Google Pixel devices pair Tensor silicon with the cleanest Android build available. Guaranteed seven years of OS and security updates makes Pixel the strongest long-term value in the flagship tier.",
    founded: "1998",
    origin: "Mountain View, USA",
  },
  Nothing: {
    tagline: "Transparent design, refreshingly light software",
    about:
      "Nothing built a following on Glyph lighting, transparent industrial design and Nothing OS — one of the fastest, least bloated Android skins shipping today.",
    founded: "2020",
    origin: "London, United Kingdom",
  },
  OnePlus: {
    tagline: "Flagship performance, obsessive charging speeds",
    about:
      "OnePlus focuses on raw speed: top-tier Snapdragon silicon, 120Hz panels and SUPERVOOC charging that refills a 6000mAh battery faster than most rivals reach half.",
    founded: "2013",
    origin: "Shenzhen, China",
  },
  Xiaomi: {
    tagline: "Leica optics without the flagship tax",
    about:
      "Xiaomi's Ultra line competes directly with the most expensive phones on the market while undercutting them on price, and the wider ecosystem covers everything from tablets to smart home.",
    founded: "2010",
    origin: "Beijing, China",
  },
  Redmi: {
    tagline: "The value benchmark every other brand is measured against",
    about:
      "Redmi delivers big batteries, high-resolution cameras and 120Hz displays at mid-range prices. It is the best-selling sub-₦500,000 line we carry.",
    founded: "2013",
    origin: "Beijing, China",
  },
  TECNO: {
    tagline: "Built for African networks, light and heat",
    about:
      "TECNO tunes its cameras for darker skin tones and its radios for local network conditions. Service centres across Lagos, Abuja and Port Harcourt make after-sales genuinely convenient.",
    founded: "2006",
    origin: "Shenzhen, China",
  },
  Infinix: {
    tagline: "Fast charging and big screens at entry prices",
    about:
      "Infinix targets young buyers with aggressive spec sheets — 108MP sensors, 45W charging and 120Hz panels — at prices that stay under the mid-range ceiling.",
    founded: "2013",
    origin: "Hong Kong",
  },
  ASUS: {
    tagline: "ROG for gaming, Zenbook for the commute",
    about:
      "ASUS runs two elite lines: Republic of Gamers for tournament-grade cooling and refresh rates, and Zenbook for OLED ultraportables that survive a full working day.",
    founded: "1989",
    origin: "Taipei, Taiwan",
  },
  Dell: {
    tagline: "XPS craftsmanship, Alienware firepower",
    about:
      "Dell's XPS chassis remain the benchmark for premium Windows build quality, while Alienware pushes desktop-class GPUs into portable machines.",
    founded: "1984",
    origin: "Round Rock, USA",
  },
  Lenovo: {
    tagline: "ThinkPad reliability, Legion performance",
    about:
      "Lenovo ships the widest laptop range on the market. Legion covers gaming and creation, Yoga covers thin-and-light, and ThinkPad remains the durability standard.",
    founded: "1984",
    origin: "Beijing, China",
  },
  HP: {
    tagline: "Spectre elegance meets Omen horsepower",
    about:
      "HP balances business-grade security features with the Omen gaming line, and its service network is one of the broadest available in Nigeria.",
    founded: "1939",
    origin: "Palo Alto, USA",
  },
  MSI: {
    tagline: "Uncompromised thermals for extreme workloads",
    about:
      "MSI builds for people who render, stream and compete simultaneously. Cooler Boost thermals and mechanical-feel keyboards define the line.",
    founded: "1986",
    origin: "New Taipei City, Taiwan",
  },
  Acer: {
    tagline: "Predator power at accessible pricing",
    about:
      "Acer consistently offers the cheapest route into RTX gaming, and the Swift line brings OLED panels down into mainstream budgets.",
    founded: "1976",
    origin: "New Taipei City, Taiwan",
  },
  Sony: {
    tagline: "Audio, imaging and PlayStation under one badge",
    about:
      "Sony leads three categories at once: noise cancelling headphones, full-frame mirrorless cameras and console gaming. All three are stocked here.",
    founded: "1946",
    origin: "Tokyo, Japan",
  },
  Logitech: {
    tagline: "Input devices professionals refuse to replace",
    about:
      "From MX productivity peripherals to G-series esports gear, Logitech dominates the desk. Multi-device pairing and battery life are the standouts.",
    founded: "1981",
    origin: "Lausanne, Switzerland",
  },
  JBL: {
    tagline: "Portable sound that survives real life",
    about:
      "JBL speakers pair rugged IP ratings with the bass response people actually want. The Charge and Tour ranges are perennial best sellers.",
    founded: "1946",
    origin: "Los Angeles, USA",
  },
  Anker: {
    tagline: "Charging infrastructure done properly",
    about:
      "Anker's GaN chargers, power banks and cables are the safest third-party power products we stock, all with generous warranty terms.",
    founded: "2011",
    origin: "Shenzhen, China",
  },
  UGREEN: {
    tagline: "Connectivity, storage and power accessories",
    about:
      "UGREEN covers everything between your devices — hubs, GaN chargers, NAS units and cables built to spec rather than to a price.",
    founded: "2012",
    origin: "Shenzhen, China",
  },
};

const genericGuide = (name: string) => [
  {
    title: `Pick the right ${name} tier`,
    body: `Entry models cover messaging, media and light multitasking. Pro tiers add better silicon, brighter panels and longer software support. Buy one tier above your current device to feel a real difference.`,
  },
  {
    title: "Storage beats almost everything",
    body: "Most regrets come from storage, not speed. On phones start at 256GB, on laptops start at 512GB, and never plan to rely on cloud storage for daily work.",
  },
  {
    title: "Check warranty and origin",
    body: `Every ${name} unit we sell is original with verified warranty. Ask for the IMEI or serial before payment and register it on the manufacturer portal the day it arrives.`,
  },
  {
    title: "Budget for the accessories",
    body: "Add roughly 10% of device cost for a case, screen protection and a fast charger. It is the cheapest insurance you will ever buy.",
  },
];

const genericFaqs = (name: string) => [
  { q: `Are ${name} devices sold here original?`, a: `Yes. Every ${name} device is sourced through authorised channels, sealed, and comes with verified warranty documentation.` },
  { q: "How long is the warranty?", a: "Twelve months manufacturer warranty on devices, six months on accessories, handled through our Lagos and Abuja service desks." },
  { q: "Can I pay on delivery?", a: "Pay-on-delivery is available in Lagos, Abuja and Port Harcourt. Other states use Paystack, Flutterwave or bank transfer." },
  { q: "Do you ship nationwide?", a: "Yes. Delivery is 1–2 working days within Lagos and 2–4 working days to every other state." },
  { q: `Can I trade in my old ${name} device?`, a: "Yes. Bring it to any branch for a same-day valuation and the credit is applied instantly to your new purchase." },
];

const genericNews = (name: string) => [
  { title: `${name} confirms its next launch window`, date: "2026-07-28", excerpt: `Supply-chain reports point to a ${name} refresh landing before the end of the quarter, with pricing expected to hold steady.` },
  { title: `Firmware update improves ${name} battery behaviour`, date: "2026-07-14", excerpt: "The latest rollout tightens background wake locks and adds a smarter adaptive charging curve." },
  { title: `${name} expands service coverage in Nigeria`, date: "2026-06-30", excerpt: "Two additional authorised repair partners are now live, cutting turnaround times to roughly 72 hours." },
];

export const brandInfos: BrandInfo[] = brands.map((b) => {
  const copy = brandCopy[b.name] ?? {
    tagline: `Original ${b.name} products with verified warranty`,
    about: `${b.name} products sold at Anonymous Gadgets are original, sealed and backed by manufacturer warranty with local service support.`,
    founded: "—",
    origin: "—",
  };
  return {
    name: b.name,
    slug: slugify(b.name),
    url: b.url,
    ...copy,
    guide: genericGuide(b.name),
    faqs: genericFaqs(b.name),
    news: genericNews(b.name),
  };
});

export const getBrand = (slug: string) => brandInfos.find((b) => b.slug === slug);

/* ---------------------------------- deals ---------------------------------- */

export const coupons = [
  { code: "ANON15", label: "15% off any order above ₦500,000", expires: "31 Aug", value: 0.15 },
  { code: "FREESHIP", label: "Free express delivery nationwide", expires: "30 Sep", value: 0 },
  { code: "STUDENT10", label: "10% student discount with valid ID", expires: "Always on", value: 0.1 },
  { code: "WEEKEND8", label: "8% weekend flash discount", expires: "Sun 23:59", value: 0.08 },
];

export const bundles = [
  { title: "Creator Starter Kit", items: ["MacBook Air 15 M4", "AirPods Pro 3", "Anker Prime 250W"], price: 2680000, was: 2967000 },
  { title: "Gamer Battlestation", items: ["ROG Strix G18", "Logitech G Pro X Superlight 2", "JBL Charge 6"], price: 3480000, was: 3583000 },
  { title: "Everyday Flagship Pack", items: ["Pixel 9 Pro XL", "Nothing Ear (a)", "UGREEN Nexode 300W"], price: 1590000, was: 1686000 },
];

export const dealSections = [
  { key: "flash", title: "Flash Sales", note: "Prices reset the moment the timer hits zero." },
  { key: "weekend", title: "Weekend Deals", note: "Live from Friday 6pm until Sunday midnight." },
  { key: "clearance", title: "Clearance Sale", note: "Final units, last-generation stock, no restock." },
  { key: "student", title: "Student Discounts", note: "Verify with a school ID and save on every order." },
];

/* ----------------------------------- blog ---------------------------------- */

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  body: string[];
  tone: string;
};

const postTones = [
  "linear-gradient(140deg, oklch(0.32 0.16 295), oklch(0.55 0.2 300))",
  "linear-gradient(140deg, oklch(0.28 0.12 265), oklch(0.6 0.19 250))",
  "linear-gradient(140deg, oklch(0.3 0.15 310), oklch(0.58 0.2 290))",
];

const rawPosts: Omit<Post, "slug" | "tone">[] = [
  {
    title: "Pixel 9 Pro XL vs iPhone 16 Pro Max: the honest verdict",
    category: "Comparisons",
    excerpt: "Two flagships, two philosophies. We ran both through two weeks of Lagos traffic, low light and heavy battery days.",
    date: "2026-08-01",
    readTime: "8 min",
    author: "Ify Anozie",
    body: [
      "On paper these phones trade blows. In practice they solve different problems. The Pixel wins on computational photography and software longevity; the iPhone wins on sustained performance, video and resale value.",
      "Battery is closer than the spec sheet suggests. The Pixel's 5060mAh cell held a 6h20m screen-on average against the iPhone's 6h05m, but the iPhone recovers faster under heat.",
      "If you shoot stills and keep phones for four years, buy the Pixel. If you shoot video, live inside an Apple ecosystem, or care about resale, buy the iPhone.",
    ],
  },
  {
    title: "The 2026 gaming laptop buying guide",
    category: "Buying Guides",
    excerpt: "GPU tiers, panel refresh rates, thermals and the three specs that actually decide your frame rate.",
    date: "2026-07-26",
    readTime: "11 min",
    author: "Tunde Bakare",
    body: [
      "Start with the GPU and its power limit. A 4070 at 140W will beat a 4080 at 90W in most titles, so always check the total graphics power before comparing badges.",
      "Refresh rate beyond 165Hz only matters for competitive shooters. For everything else, spend that money on RAM and an OLED panel.",
      "Thermals decide long-term happiness. Look for triple-fan designs, vapour chambers and a chassis that lets you undervolt without losing warranty.",
    ],
  },
  {
    title: "How on-device AI quietly changed the phones you buy",
    category: "AI Articles",
    excerpt: "NPUs stopped being a marketing line and started deciding photo quality, battery life and translation speed.",
    date: "2026-07-19",
    readTime: "6 min",
    author: "Chiamaka Eze",
    body: [
      "Every flagship now ships a neural engine capable of running multi-billion-parameter models locally. That is why your camera fixes motion blur before you see the shot.",
      "The practical wins are unglamorous: better call noise suppression, offline translation, smarter battery scheduling and instant document summaries.",
      "When comparing phones, ask how much RAM the model reserves. On-device AI needs headroom, which is why 12GB is now the realistic minimum.",
    ],
  },
  {
    title: "Sony WH-1000XM6 review: still the commuter's default",
    category: "Product Reviews",
    excerpt: "Better adaptive cancellation, a lighter frame and a clearer mid-range — but the price has moved too.",
    date: "2026-07-11",
    readTime: "7 min",
    author: "Ify Anozie",
    body: [
      "The new processor handles wind noise dramatically better, which matters far more in real use than another decibel of static cancellation.",
      "Comfort is the quiet upgrade. Thirty grams lighter with a wider headband spread makes a five-hour flight genuinely tolerable.",
      "If you own the XM5, this is a skip. Coming from the XM4 or anything older, it is a straightforward buy.",
    ],
  },
  {
    title: "Nigeria's fastest-growing gadget categories this year",
    category: "Trending Technology",
    excerpt: "Handhelds, GaN charging and NAS storage are growing faster than phones — here is why.",
    date: "2026-07-03",
    readTime: "5 min",
    author: "Tunde Bakare",
    body: [
      "Portable gaming handhelds tripled in volume year on year as PC libraries became genuinely mobile.",
      "GaN charging is replacing multiple bricks in one purchase, and buyers now treat a 200W desk charger as essential rather than optional.",
      "Home NAS units are surging as creators stop trusting subscription cloud storage with their archives.",
    ],
  },
  {
    title: "Latest news: foldables finally hit mainstream pricing",
    category: "Latest News",
    excerpt: "Two new foldables landed below the ₦900,000 mark this month, and durability testing looks promising.",
    date: "2026-06-27",
    readTime: "4 min",
    author: "Chiamaka Eze",
    body: [
      "Hinge engineering has improved to the point where 400,000-fold ratings are standard rather than aspirational.",
      "Crease visibility is still the compromise, though the newest ultra-thin glass reduces it noticeably under direct light.",
      "For most buyers, a foldable at this price is now a reasonable primary phone rather than a novelty second device.",
    ],
  },
];

export const posts: Post[] = rawPosts.map((p, i) => ({
  ...p,
  slug: slugify(p.title),
  tone: postTones[i % postTones.length]!,
}));

export const postCategories = Array.from(new Set(posts.map((p) => p.category)));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/* --------------------------------- reviews --------------------------------- */

export const customerReviews = [
  { name: "Adaeze O.", rating: 5, date: "2 weeks ago", title: "Exactly as described", body: "Sealed box, original charger, IMEI checked out on the manufacturer portal. Delivered in Lagos the same day I ordered.", images: 3, verified: true },
  { name: "Kelechi N.", rating: 4, date: "3 ago", title: "Great device, packaging could improve", body: "Performance is superb and battery easily lasts a full day of heavy use. The outer courier packaging arrived a little dented.", images: 1, verified: true },
  { name: "Bilal M.", rating: 5, date: "1 month ago", title: "Worth every naira", body: "Upgraded from a three-year-old device and the difference in camera and speed is enormous. Support answered my warranty question in minutes.", images: 2, verified: true },
  { name: "Grace A.", rating: 5, date: "2 months ago", title: "Fast nationwide delivery", body: "Ordered from Enugu on a Tuesday and it arrived Thursday morning. Trade-in credit was applied without any drama.", images: 0, verified: true },
];

export const ratingBreakdown = [
  { stars: 5, count: 312 },
  { stars: 4, count: 84 },
  { stars: 3, count: 21 },
  { stars: 2, count: 6 },
  { stars: 1, count: 3 },
];

/* ---------------------------------- search --------------------------------- */

export const trendingSearches = [
  "iPhone 16 Pro Max",
  "PS5 Pro bundle",
  "gaming laptop under 2 million",
  "Pixel 9 Pro XL",
  "noise cancelling headphones",
  "power bank 100W",
];

export const searchIndex = products.map((p) => ({
  id: p.id,
  label: p.name,
  brand: p.brand,
  category: p.category,
}));
