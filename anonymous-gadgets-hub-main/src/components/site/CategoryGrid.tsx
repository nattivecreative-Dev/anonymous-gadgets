import { Link } from "@tanstack/react-router";
import {
  Camera,
  Cpu,
  Gamepad2,
  Headphones,
  House,
  Laptop,
  Plug,
  Smartphone,
  Tablet,
  Watch,
  Wifi,
} from "lucide-react";

const items = [
  { label: "Phones", icon: Smartphone },
  { label: "Laptops", icon: Laptop },
  { label: "Gaming", icon: Gamepad2 },
  { label: "Accessories", icon: Plug },
  { label: "Smart Watches", icon: Watch },
  { label: "Audio", icon: Headphones },
  { label: "Tablets", icon: Tablet },
  { label: "Cameras", icon: Camera },
  { label: "Networking", icon: Wifi },
  { label: "Smart Home", icon: House },
];

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold sm:text-3xl">Shop by Category</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Ten curated departments, thousands of verified devices.
          </p>
        </div>
        <Cpu className="hidden size-8 text-violet-glow sm:block" aria-hidden />
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {items.map(({ label, icon: Icon }) => (
          <li key={label}>
            <Link
              to="/shop"
              className="group flex flex-col items-center gap-3 rounded-3xl border border-border bg-card p-5 text-center shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-float)]"
            >
              <span
                className="grid size-14 place-items-center rounded-2xl text-primary-foreground transition-transform duration-300 group-hover:scale-110"
                style={{ background: "var(--gradient-brand)" }}
              >
                <Icon className="size-6" aria-hidden />
              </span>
              <span className="text-sm font-semibold">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}