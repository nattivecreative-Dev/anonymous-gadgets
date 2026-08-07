import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Heart, Repeat2, ShoppingCart, Star } from "lucide-react";
import { naira, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare } = useStore();
  const [imgFailed, setImgFailed] = useState(false);
  const off = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const actions = [
    {
      label: wishlist.includes(product.id) ? "Remove from wishlist" : "Add to wishlist",
      icon: Heart,
      active: wishlist.includes(product.id),
      onClick: () => toggleWishlist(product.id),
    },
    {
      label: compare.includes(product.id) ? "Remove from compare" : "Compare",
      icon: Repeat2,
      active: compare.includes(product.id),
      onClick: () => toggleCompare(product.id),
    },
  ];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-float)]">
      <Link
        to="/product/$productId"
        params={{ productId: product.id }}
        className="relative block aspect-square overflow-hidden"
        style={{ background: product.tone }}
        aria-label={product.name}
      >
        {!imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center px-4 text-center text-[11px] font-medium uppercase tracking-widest text-primary/70 transition-transform duration-500 group-hover:scale-110">
            Product image
          </span>
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {off > 0 && (
            <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
              -{off}%
            </span>
          )}
          {product.tag && (
            <span className="rounded-full bg-card/90 px-2 py-0.5 text-[10px] font-semibold text-primary">
              {product.tag}
            </span>
          )}
        </div>
      </Link>

      <div className="absolute right-2 top-2 z-10 flex flex-col gap-1.5 opacity-100 transition-opacity lg:opacity-0 lg:group-hover:opacity-100">
        {actions.map(({ label, icon: Icon, active, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            aria-label={`${label}: ${product.name}`}
            className={`grid size-8 place-items-center rounded-full shadow-sm transition-colors ${
              active
                ? "bg-primary text-primary-foreground"
                : "bg-card/90 text-foreground hover:bg-primary hover:text-primary-foreground"
            }`}
          >
            <Icon className="size-4" aria-hidden />
          </button>
        ))}
        <Link
          to="/product/$productId"
          params={{ productId: product.id }}
          aria-label={`Quick view: ${product.name}`}
          className="grid size-8 place-items-center rounded-full bg-card/90 text-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Eye className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        <Link
          to="/brand/$brandSlug"
          params={{ brandSlug: product.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-") }}
          className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
        >
          {product.brand}
        </Link>
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug sm:text-base">
          <Link to="/product/$productId" params={{ productId: product.id }}>
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
          <Star className="size-3.5 fill-current text-violet-glow" aria-hidden />
          {product.rating} · {product.reviews} reviews
        </div>
        <div className="mt-1 flex flex-wrap items-baseline gap-2">
          <span className="text-base font-bold text-primary sm:text-lg">{naira(product.price)}</span>
          {product.oldPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {naira(product.oldPrice)}
            </span>
          )}
        </div>
        <p className={`text-[11px] font-medium ${product.inStock ? "text-electric" : "text-destructive"}`}>
          {product.inStock ? "In stock — ships today" : "Out of stock"}
        </p>
        <div className="mt-auto grid grid-cols-[1fr_auto] gap-2 pt-3">
          <Link
            to="/checkout"
            onClick={() => addToCart(product.id)}
            className="grid min-h-10 place-items-center rounded-full px-3 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:text-sm"
            style={{ background: "var(--gradient-brand)" }}
          >
            Buy Now
          </Link>
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            aria-label={`Add ${product.name} to cart`}
            className="grid size-10 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-accent"
          >
            <ShoppingCart className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export function ProductRail({ items, title }: { items: Product[]; title: string }) {
  if (!items.length) return null;
  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
      <div className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 sm:gap-4">
        {items.map((product) => (
          <div key={product.id} className="w-44 shrink-0 snap-start sm:w-56">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}