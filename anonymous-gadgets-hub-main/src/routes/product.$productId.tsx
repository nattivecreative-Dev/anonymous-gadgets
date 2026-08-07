import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  BadgeCheck,
  Box,
  Check,
  Heart,
  Minus,
  Play,
  Plus,
  Repeat2,
  RotateCcw,
  RotateCw,
  Share2,
  Shield,
  ShoppingCart,
  Truck,
  Undo2,
} from "lucide-react";
import { PageShell, Breadcrumbs, Panel } from "@/components/site/PageShell";
import { ProductRail } from "@/components/site/ProductCard";
import { Countdown, Stars } from "@/components/site/Bits";
import { naira, products } from "@/data/catalog";
import {
  customerReviews,
  getProduct,
  ratingBreakdown,
  relatedProducts,
  slugify,
} from "@/data/site";
import { productsFromIds, useStore } from "@/lib/store";

export const Route = createFileRoute("/product/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { name: product.name, brand: product.brand, price: product.price };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product unavailable — Anonymous Gadgets" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.name} — Buy at Anonymous Gadgets`;
    const description = `Buy the ${loaderData.name} from ${loaderData.brand} at ${naira(loaderData.price)}. Original device, verified warranty, express nationwide delivery.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProductMissing,
  errorComponent: ({ error }) => (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center" role="alert">
        <h1 className="text-2xl font-bold">We couldn't load this product</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      </div>
    </PageShell>
  ),
  component: ProductPage,
});

function ProductMissing() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This gadget may have sold out or been renamed.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-grid min-h-11 place-items-center rounded-full px-6 text-sm font-semibold text-primary-foreground"
          style={{ background: "var(--gradient-brand)" }}
        >
          Browse the shop
        </Link>
      </div>
    </PageShell>
  );
}

const galleryViews = ["Front", "Back", "Side", "Detail", "In hand"];

function ProductPage() {
  const { productId } = Route.useParams();
  const product = getProduct(productId)!;
  const store = useStore();
  const [active, setActive] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.colors?.[0] ?? "Default");
  const [variant, setVariant] = useState(
    `${product.ram ? `${product.ram} RAM` : "Standard"} · ${product.storage ?? "Base"}`,
  );
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [spin, setSpin] = useState(0);
  const [tab, setTab] = useState("features");
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    store.trackView(product.id);
    setActive(0);
    setQty(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const related = useMemo(() => relatedProducts(product, 8), [product]);
  const fbt = related.slice(0, 3);
  const recent = productsFromIds(store.recent).filter((p) => p.id !== product.id).slice(0, 8);
  const ai = useMemo(
    () =>
      products
        .filter((p) => p.id !== product.id && Math.abs(p.price - product.price) < product.price * 0.6)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8),
    [product],
  );

  const off = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;
  const variants = ["128GB", "256GB", "512GB", "1TB"].map((s) => `${product.ram ?? "8GB"} RAM · ${s}`);
  const totalReviews = ratingBreakdown.reduce((n, r) => n + r.count, 0);
  const fbtTotal = fbt.reduce((n, p) => n + p.price, product.price);

  const specs: [string, string][] = [
    ["Brand", product.brand],
    ["Model", product.name],
    ["Category", product.category],
    ["Display", product.screen ?? "—"],
    ["Processor", product.processor ?? "—"],
    ["Memory", product.ram ?? "—"],
    ["Storage", product.storage ?? "—"],
    ["Operating system", product.os ?? "—"],
    ["Camera", product.camera ?? "—"],
    ["Battery", product.battery ?? "—"],
    ["Connectivity", "5G · Wi-Fi 7 · Bluetooth 5.4 · NFC"],
    ["Warranty", "12 months manufacturer warranty"],
  ];

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url });
        return;
      } catch {
        /* user dismissed */
      }
    }
    await navigator.clipboard?.writeText(url);
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-7xl px-4 py-6">
        <Breadcrumbs
          trail={[
            { label: "Shop", to: "/shop" },
            { label: product.category },
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          {/* Gallery */}
          <div className="animate-rise">
            <div
              ref={stageRef}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setZoom({
                  x: ((e.clientX - r.left) / r.width) * 100,
                  y: ((e.clientY - r.top) / r.height) * 100,
                });
              }}
              onMouseLeave={() => setZoom(null)}
              onTouchStart={() => setZoom({ x: 50, y: 50 })}
              onTouchEnd={() => setZoom(null)}
              className="relative aspect-square overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-float)]"
              style={{ background: product.tone }}
            >
              <div
                className="absolute inset-0 grid place-items-center transition-transform duration-200"
                style={{
                  transform: zoom ? "scale(1.9)" : "scale(1)",
                  transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : "center",
                }}
              >
                {!imgFailed ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={() => setImgFailed(true)}
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary/70">
                    {galleryViews[active]} view
                  </span>
                )}
              </div>
              {off > 0 && (
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  -{off}% today
                </span>
              )}
              <span className="absolute bottom-4 right-4 rounded-full glass px-3 py-1 text-[11px] font-medium">
                Hover or tap to zoom
              </span>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {galleryViews.map((view, i) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${view} image`}
                  aria-pressed={i === active}
                  className={`grid size-16 shrink-0 place-items-center rounded-2xl border text-[9px] font-semibold uppercase tracking-wider transition-all duration-300 sm:size-20 ${
                    i === active
                      ? "border-primary shadow-[var(--shadow-card)]"
                      : "border-border opacity-70 hover:-translate-y-0.5 hover:opacity-100"
                  }`}
                  style={{ background: product.tone }}
                >
                  {view}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Panel className="!p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <RotateCw className="size-4 text-primary" aria-hidden /> 360° viewer
                </p>
                <div
                  className="mt-3 grid h-32 place-items-center rounded-2xl"
                  style={{ background: product.tone, transform: `rotate(${spin}deg)` }}
                >
                  <span className="text-[10px] uppercase tracking-widest text-primary/70">
                    Frame {Math.round((((spin % 360) + 360) % 360) / 15) + 1} / 24
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSpin((s) => s - 15)}
                    aria-label="Rotate left"
                    className="grid size-9 place-items-center rounded-full border border-border transition-colors hover:bg-accent"
                  >
                    <RotateCcw className="size-4" aria-hidden />
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={((spin % 360) + 360) % 360}
                    onChange={(e) => setSpin(Number(e.target.value))}
                    aria-label="Rotate product"
                    className="h-1 flex-1 accent-[var(--primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setSpin((s) => s + 15)}
                    aria-label="Rotate right"
                    className="grid size-9 place-items-center rounded-full border border-border transition-colors hover:bg-accent"
                  >
                    <RotateCw className="size-4" aria-hidden />
                  </button>
                </div>
              </Panel>

              <Panel className="!p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Play className="size-4 text-primary" aria-hidden /> Product video
                </p>
               <div className="mt-3 overflow-hidden rounded-2xl">
  <iframe
    width="100%"
    height="220"
    src={`https://www.youtube.com/embed/${product.videoId}`}
    title={product.name}
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  />
</div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Hands-on walkthrough — 4:12. Video upload slot reserved.
                </p>
              </Panel>
            </div>
          </div>

          {/* Buy box */}
          <div className="animate-rise">
            <Link
              to="/brand/$brandSlug"
              params={{ brandSlug: slugify(product.brand) }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            >
              {product.brand}
            </Link>
            <h1 className="mt-2 text-2xl font-bold sm:text-4xl">{product.name}</h1>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <Stars rating={product.rating} />
              <span className="font-semibold">{product.rating}</span>
              <a href="#reviews" className="text-muted-foreground underline-offset-4 hover:underline">
                {product.reviews} reviews
              </a>
              <span className="flex items-center gap-1 text-electric">
                <BadgeCheck className="size-4" aria-hidden /> {product.sold ?? 120}+ sold
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">{naira(product.price)}</span>
              {product.oldPrice && (
                <span className="text-base text-muted-foreground line-through">
                  {naira(product.oldPrice)}
                </span>
              )}
              {off > 0 && (
                <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                  You save {naira((product.oldPrice ?? 0) - product.price)}
                </span>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  product.inStock
                    ? "bg-accent text-accent-foreground"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                {product.inStock ? "In stock — 14 units left" : "Out of stock"}
              </span>
              <Countdown hours={9} label="Deal ends in" />
            </div>

            {product.colors?.length ? (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Available colours
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      aria-pressed={color === c}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
                        color === c
                          ? "border-primary bg-accent text-accent-foreground"
                          : "border-border hover:-translate-y-0.5"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Storage / RAM variant
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    aria-pressed={variant === v}
                    className={`rounded-2xl border px-3 py-2 text-[11px] font-medium transition-all duration-300 ${
                      variant === v
                        ? "border-primary bg-accent text-accent-foreground shadow-[var(--shadow-card)]"
                        : "border-border hover:-translate-y-0.5 hover:bg-accent/50"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-border">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="grid size-11 place-items-center rounded-full transition-colors hover:bg-accent"
                >
                  <Minus className="size-4" aria-hidden />
                </button>
                <span className="min-w-10 text-center text-sm font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="grid size-11 place-items-center rounded-full transition-colors hover:bg-accent"
                >
                  <Plus className="size-4" aria-hidden />
                </button>
              </div>

              <button
                type="button"
                onClick={() => store.addToCart(product.id, qty, { variant, color })}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
              >
                <ShoppingCart className="size-4" aria-hidden /> Add to cart
              </button>

              <Link
                to="/checkout"
                onClick={() => store.addToCart(product.id, qty, { variant, color })}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                style={{ background: "var(--gradient-brand)" }}
              >
                Buy now
              </Link>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                {
                  label: store.wishlist.includes(product.id) ? "In wishlist" : "Wishlist",
                  icon: Heart,
                  onClick: () => store.toggleWishlist(product.id),
                  active: store.wishlist.includes(product.id),
                },
                {
                  label: store.compare.includes(product.id) ? "In compare" : "Compare",
                  icon: Repeat2,
                  onClick: () => store.toggleCompare(product.id),
                  active: store.compare.includes(product.id),
                },
                { label: "Share", icon: Share2, onClick: share, active: false },
              ].map(({ label, icon: Icon, onClick, active }) => (
                <button
                  key={label}
                  type="button"
                  onClick={onClick}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-all duration-300 ${
                    active ? "border-primary bg-accent text-accent-foreground" : "border-border hover:-translate-y-0.5"
                  }`}
                >
                  <Icon className="size-4" aria-hidden /> {label}
                </button>
              ))}
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Truck, title: "Delivery estimate", note: "Lagos in 24h · nationwide 2–4 days" },
                { icon: Shield, title: "Warranty", note: "12 months manufacturer cover" },
                { icon: Undo2, title: "Returns", note: "7-day return on sealed items" },
                { icon: Box, title: "In the box", note: "Device, cable, docs, SIM tool" },
              ].map(({ icon: Icon, title, note }) => (
                <li
                  key={title}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{title}</p>
                    <p className="truncate text-[11px] text-muted-foreground">{note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Frequently bought together */}
        <section className="mt-12">
          <h2 className="text-xl font-bold sm:text-2xl">Frequently bought together</h2>
          <Panel className="mt-4">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <ul className="grid gap-3 sm:grid-cols-3">
                {[product, ...fbt].slice(0, 4).map((p) => (
                  <li key={p.id} className="flex items-center gap-3">
                    <span className="size-14 shrink-0 rounded-2xl" style={{ background: p.tone }} aria-hidden />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">{p.name}</p>
                      <p className="text-xs text-primary">{naira(p.price)}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Bundle total</p>
                <p className="text-xl font-bold text-primary">{naira(fbtTotal)}</p>
                <button
                  type="button"
                  onClick={() => [product, ...fbt].forEach((p) => store.addToCart(p.id))}
                  className="mt-2 inline-grid min-h-10 place-items-center rounded-full px-5 text-xs font-semibold text-primary-foreground"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  Add all to cart
                </button>
              </div>
            </div>
          </Panel>
        </section>

        {/* Detail tabs */}
        <section className="mt-12">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              ["features", "Key Features"],
              ["description", "Full Description"],
              ["specs", "Technical Specifications"],
              ["box", "What's in the Box"],
              ["warranty", "Warranty"],
              ["shipping", "Shipping"],
              ["returns", "Return Policy"],
            ].map(([key, label]) => (
              <button
                key={key as string}
                type="button"
                onClick={() => setTab(key as string)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
                  tab === key
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border hover:-translate-y-0.5 hover:bg-accent"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <Panel className="mt-4 animate-rise">
            {tab === "features" && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  `${product.screen ?? "Large"} high-refresh display tuned for outdoor brightness`,
                  `${product.processor ?? "Flagship-class"} silicon with dedicated neural engine`,
                  `${product.camera ?? "Multi-lens"} imaging system with night mode`,
                  `${product.battery ?? "All-day"} battery with rapid charging`,
                  `${product.ram ?? "Ample"} memory and ${product.storage ?? "generous"} storage`,
                  "Original sealed unit with verified Nigerian warranty",
                ].map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {tab === "description" && (
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>
                  The {product.name} sits at the top of {product.brand}'s {product.category.toLowerCase()}{" "}
                  line-up, combining {product.processor ?? "flagship silicon"} with a{" "}
                  {product.screen ?? "premium"} panel built for daylight legibility and long sessions.
                </p>
                <p>
                  Anonymous Gadgets sources every unit through authorised channels. Each device is
                  inspected, IMEI or serial verified, and sealed before dispatch. You get the full
                  manufacturer warranty plus our own 7-day satisfaction window.
                </p>
                <p>
                  Pair it with a fast charger and protective case from our accessories range, or trade in
                  your current device at any branch for instant credit against this purchase.
                </p>
              </div>
            )}

            {tab === "specs" && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">Technical specifications for {product.name}</caption>
                  <tbody>
                    {specs.map(([k, v]) => (
                      <tr key={k} className="border-b border-border/60 last:border-0">
                        <th scope="row" className="py-3 pr-4 text-left font-medium text-muted-foreground">
                          {k}
                        </th>
                        <td className="py-3 font-medium">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "box" && (
              <ul className="grid gap-2 text-sm sm:grid-cols-2">
                {[
                  `${product.name} (${color})`,
                  "USB-C to USB-C fast charge cable",
                  "Quick start guide and warranty card",
                  "SIM ejector tool (where applicable)",
                  "Protective sleeve",
                  "Anonymous Gadgets authenticity certificate",
                ].map((i) => (
                  <li key={i} className="flex gap-2">
                    <Box className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            )}

            {tab === "warranty" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>12 months manufacturer warranty covering hardware and battery defects.</p>
                <p>Accessories carry 6 months cover. Physical and liquid damage are excluded.</p>
                <p>
                  Claims are handled at our Lagos, Abuja and Port Harcourt service desks with typical
                  turnaround of 72 hours.
                </p>
              </div>
            )}

            {tab === "shipping" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>Lagos mainland and island: same-day or next-day delivery on orders before 2pm.</p>
                <p>Abuja and Port Harcourt: 1–2 working days. All other states: 2–4 working days.</p>
                <p>Free express delivery on orders above ₦150,000. Pay-on-delivery in major cities.</p>
              </div>
            )}

            {tab === "returns" && (
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>7-day return window on sealed items in original packaging with all accessories.</p>
                <p>Faulty units are replaced immediately, not repaired, within the first 14 days.</p>
                <p>Refunds land back on the original payment method within 3–5 working days.</p>
              </div>
            )}
          </Panel>
        </section>

        {/* Reviews */}
        <section id="reviews" className="mt-12 scroll-mt-24">
          <h2 className="text-xl font-bold sm:text-2xl">Ratings & reviews</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
            <Panel>
              <p className="text-4xl font-bold text-primary">{product.rating}</p>
              <Stars rating={product.rating} size="size-4" />
              <p className="mt-1 text-xs text-muted-foreground">{totalReviews} verified ratings</p>
              <ul className="mt-4 space-y-2">
                {ratingBreakdown.map((r) => (
                  <li key={r.stars} className="flex items-center gap-2 text-xs">
                    <span className="w-8 shrink-0">{r.stars}★</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <span
                        className="block h-full rounded-full transition-[width] duration-700"
                        style={{
                          width: `${(r.count / totalReviews) * 100}%`,
                          background: "var(--gradient-brand)",
                        }}
                      />
                    </span>
                    <span className="w-8 shrink-0 text-right text-muted-foreground">{r.count}</span>
                  </li>
                ))}
              </ul>
            </Panel>

            <div className="space-y-3">
              {customerReviews.map((r) => (
                <Panel key={r.name} className="!p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="grid size-9 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">
                      {r.name.slice(0, 1)}
                    </span>
                    <p className="text-sm font-semibold">{r.name}</p>
                    {r.verified && (
                      <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                        Verified purchase
                      </span>
                    )}
                    <span className="ml-auto text-xs text-muted-foreground">{r.date}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Stars rating={r.rating} />
                    <p className="text-sm font-semibold">{r.title}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{r.body}</p>
                  {r.images > 0 && (
                    <div className="mt-3 flex gap-2">
                      {Array.from({ length: r.images }).map((_, i) => (
                        <span
                          key={i}
                          className="grid size-16 place-items-center rounded-xl text-[9px] uppercase tracking-widest text-primary/70"
                          style={{ background: product.tone }}
                        >
                          Photo
                        </span>
                      ))}
                    </div>
                  )}
                </Panel>
              ))}
            </div>
          </div>
        </section>

        <ProductRail items={related} title="Similar products" />
        <ProductRail items={ai} title="AI recommended for you" />
        <ProductRail items={recent} title="Recently viewed" />
      </div>
    </PageShell>
  );
}