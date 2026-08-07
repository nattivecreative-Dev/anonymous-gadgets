import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Gamepad2,
  Heart,
  Home,
  Laptop,
  Mic,
  Repeat2,
  Search,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  User,
} from "lucide-react";
import { navCategories } from "@/data/catalog";
import { useStore } from "@/lib/store";

const mobileTabs = [
  { label: "Home", icon: Home, to: "/" },
  { label: "Shop", icon: ShoppingBag, to: "/shop" },
  { label: "Deals", icon: Smartphone, to: "/deals" },
  { label: "Blog", icon: Laptop, to: "/blog" },
  { label: "Wishlist", icon: Heart, to: "/wishlist" },
  { label: "Cart", icon: ShoppingCart, to: "/cart" },
];

const navLinks = [
  { label: "Shop", to: "/shop" },
  { label: "Deals", to: "/deals" },
  { label: "Brands", to: "/brands" },
  { label: "Blog", to: "/blog" },
  { label: "Compare", to: "/compare" },
  { label: "Account", to: "/account" },
];

export function SiteHeader() {
  const navigate = useNavigate();
  const { cartCount, wishlist, compare, trackSearch } = useStore();
  const [term, setTerm] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    trackSearch(term);
    navigate({ to: "/search", search: { q: term } });
  };

  const iconActions = [
    { label: "Wishlist", icon: Heart, count: wishlist.length, to: "/wishlist" as const },
    { label: "Compare", icon: Repeat2, count: compare.length, to: "/compare" as const },
    { label: "Cart", icon: ShoppingCart, count: cartCount, to: "/cart" as const },
    { label: "Notifications", icon: Bell, count: 3, to: "/account" as const },
    { label: "Account", icon: User, count: 0, to: "/account" as const },
  ];

  return (
    <header className="sticky top-0 z-40 glass shadow-[var(--shadow-card)]">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 lg:gap-6">
        <div className="flex min-w-0 items-center gap-3 lg:gap-8">
          <Link to="/" className="flex min-w-0 shrink-0 items-center gap-2">
            <span
              className="grid size-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-primary-foreground"
              style={{ background: "var(--gradient-brand)" }}
              aria-hidden
            >
              AG
            </span>
            <span className="truncate text-base font-semibold tracking-tight lg:text-lg">
              Anonymous <span className="text-gradient">Gadgets</span>
            </span>
          </Link>

          <form
            onSubmit={submit}
            className="hidden min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 transition-shadow focus-within:shadow-[var(--shadow-card)] md:flex"
          >
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              placeholder="Search phones, laptops, consoles…"
              aria-label="Search products"
            />
            <Link
              to="/search"
              search={{ q: "" }}
              aria-label="Voice search"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"
            >
              <Mic className="size-3.5" aria-hidden />
            </Link>
          </form>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <Link
            to="/search"
            search={{ q: "" }}
            aria-label="Search"
            className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-accent md:hidden"
          >
            <Search className="size-5" aria-hidden />
          </Link>
          {iconActions.map(({ label, icon: Icon, count, to }) => (
            <Link
              key={label}
              to={to}
              aria-label={label}
              className="relative hidden size-10 place-items-center rounded-full transition-colors hover:bg-accent sm:grid"
            >
              <Icon className="size-5" aria-hidden />
              {count ? (
                <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                  {count}
                </span>
              ) : null}
            </Link>
          ))}
        </div>
      </div>

      <nav aria-label="Categories" className="hidden border-t border-border/60 lg:block">
        <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4 py-2 text-sm">
          <li>
            <Link
              to="/"
              className="rounded-full px-3 py-1.5 font-medium text-primary transition-colors hover:bg-accent"
            >
              Home
            </Link>
          </li>
          {navCategories.slice(1).map((item) => (
            <li key={item.label}>
              <Link
                to="/shop"
                search={{ category: item.label }}
                className="rounded-full px-3 py-1.5 transition-colors hover:bg-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                className="rounded-full px-3 py-1.5 transition-colors hover:bg-accent"
                activeProps={{ className: "rounded-full px-3 py-1.5 bg-accent font-medium" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function MobileTabBar() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 glass pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-6">
        {mobileTabs.map(({ label, icon: Icon, to }) => (
          <li key={label}>
            <Link
              to={to}
              className="flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-medium text-muted-foreground transition-colors active:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              <Icon className="size-5" aria-hidden />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}