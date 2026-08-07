import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Twitter, Youtube } from "lucide-react";

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Shop All", to: "/shop" },
      { label: "Deals", to: "/deals" },
      { label: "Brands", to: "/brands" },
      { label: "Blog", to: "/blog" },
      { label: "Compare", to: "/compare" },
      { label: "Wishlist", to: "/wishlist" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Centre", to: "/account" },
      { label: "Track Order", to: "/account" },
      { label: "Returns", to: "/account" },
      { label: "Warranty", to: "/account" },
      { label: "Cart", to: "/cart" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/blog" },
      { label: "Search", to: "/search" },
      { label: "Checkout", to: "/checkout" },
      { label: "My Account", to: "/account" },
      { label: "Brand Directory", to: "/brands" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-semibold">
            Anonymous <span className="text-lavender">Gadgets</span>
          </p>
          <p className="mt-3 max-w-xs text-sm opacity-75">
            Nigeria's premium technology marketplace — original devices, verified warranty and
            nationwide express delivery.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm opacity-75">
            <MapPin className="size-4 shrink-0" aria-hidden /> Lagos · Abuja · Port Harcourt
          </p>
          <div className="mt-4 flex gap-2">
            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media"
                className="grid size-9 place-items-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
              >
                <Icon className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wider">{column.title}</h3>
            <ul className="mt-4 space-y-2 text-sm opacity-75">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="transition-opacity hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs opacity-70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Anonymous Gadgets. All rights reserved.</p>
          <p className="flex flex-wrap gap-3">
            {["Paystack", "Flutterwave", "Bank Transfer", "Verve", "Mastercard", "Visa"].map((m) => (
              <span key={m} className="rounded-md bg-primary-foreground/10 px-2 py-1">
                {m}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}