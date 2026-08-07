import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Truck, Undo2, Headset } from "lucide-react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { SiteHeader, MobileTabBar } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { CategoryGrid } from "@/components/site/CategoryGrid";
import { ProductCard } from "@/components/site/ProductCard";
import { BrandMarquee } from "@/components/site/BrandMarquee";
import { ReviewsCarousel } from "@/components/site/ReviewsCarousel";
import { Newsletter } from "@/components/site/Newsletter";
import { SeoContent } from "@/components/site/SeoContent";
import { SiteFooter } from "@/components/site/SiteFooter";
import { products } from "@/data/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anonymous Gadgets — Premium Phones, Laptops & Gaming" },
      {
        name: "description",
        content:
          "Shop original smartphones, gaming laptops, consoles, audio and smart home gadgets at Anonymous Gadgets. Verified warranty, flash deals and fast nationwide delivery.",
      },
      { property: "og:title", content: "Anonymous Gadgets — Premium Technology Marketplace" },
      {
        property: "og:description",
        content:
          "Original phones, laptops, consoles and accessories with verified warranty and express delivery across Nigeria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const trust = [
  { title: "24/7 Support", note: "Real humans, any hour", icon: Headset },
  { title: "Free Delivery", note: "On orders over ₦150,000", icon: Truck },
  { title: "Verified Warranty", note: "Original devices only", icon: ShieldCheck },
  { title: "7-Day Returns", note: "Sealed items, no stress", icon: Undo2 },
];

function Index() {
  const featured = products.slice(0, 8);
  const deals = products.slice(8);

  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <AnnouncementBar />
      <SiteHeader />

      <main>
        <Hero />

        <section className="mx-auto max-w-7xl px-4 pt-8">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {trust.map(({ title, note, icon: Icon }) => (
              <li
                key={title}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{title}</p>
                  <p className="truncate text-xs text-muted-foreground">{note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <CategoryGrid />

        <section className="mx-auto max-w-7xl px-4 pt-14">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <div className="min-w-0">
              <h2 className="text-xl font-bold sm:text-3xl">Featured Gadgets</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Hand-picked flagships, gaming rigs and audio this week.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors hover:bg-accent"
            >
              View all <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <BrandMarquee />

        <section className="mx-auto max-w-7xl px-4 pt-14">
          <h2 className="text-xl font-bold sm:text-3xl">Deals of the Week</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Limited stock, prices reset when the countdown ends.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {deals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <ReviewsCarousel />
        <Newsletter />
        <SeoContent />
      </main>

      <SiteFooter />
      <MobileTabBar />
    </div>
  );
}
