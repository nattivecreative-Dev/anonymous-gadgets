import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, MobileTabBar } from "@/components/site/SiteHeader";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/data/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Gadgets — Anonymous Gadgets" },
      {
        name: "description",
        content:
          "Browse phones, laptops, consoles and audio gear at Anonymous Gadgets. Filter by brand, price, storage and availability.",
      },
      { property: "og:title", content: "Shop All Gadgets — Anonymous Gadgets" },
      {
        property: "og:description",
        content: "Premium smartphones, gaming laptops, consoles and accessories with nationwide delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

const filters = [
  { title: "Brand", options: ["Apple", "Samsung", "Google", "ASUS", "Lenovo", "Sony"] },
  { title: "Storage", options: ["128GB", "256GB", "512GB", "1TB", "2TB"] },
  { title: "RAM", options: ["8GB", "12GB", "16GB", "32GB"] },
  { title: "Availability", options: ["In stock", "Pre-order"] },
];

const sorts = ["Newest", "Price: Low–High", "Price: High–Low", "Best Selling", "Trending", "Most Reviewed"];

function ShopPage() {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <AnnouncementBar />
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-2xl font-bold sm:text-4xl">All Gadgets</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {products.length} products across phones, laptops, gaming, audio and accessories.
        </p>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {sorts.map((s, i) => (
            <button
              key={s}
              type="button"
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                i === 0
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border hover:bg-accent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden h-fit rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)] lg:block">
            <h2 className="text-sm font-semibold uppercase tracking-wider">Filters</h2>
            {filters.map((group) => (
              <div key={group.title} className="mt-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.title}
                </h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {group.options.map((option) => (
                    <li key={option}>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="size-4 accent-[var(--primary)]" />
                        {option}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
      <MobileTabBar />
    </div>
  );
}