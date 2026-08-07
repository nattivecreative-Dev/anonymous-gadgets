import { BellRing, Gift, Rocket, Sparkles } from "lucide-react";

const benefits = [
  { label: "Exclusive discounts", icon: Gift },
  { label: "New arrivals first", icon: Sparkles },
  { label: "Weekly deals", icon: Rocket },
  { label: "Launch alerts", icon: BellRing },
];

export function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      <div
        className="relative overflow-hidden rounded-[2rem] p-8 text-primary-foreground shadow-[var(--shadow-float)] sm:p-12"
        style={{ background: "var(--gradient-brand)" }}
      >
        <span
          className="pointer-events-none absolute -right-10 -top-16 size-56 rounded-full bg-primary-foreground/15 blur-3xl"
          aria-hidden
        />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold sm:text-4xl">Never Miss The Latest Gadgets.</h2>
            <p className="mt-3 max-w-md text-sm opacity-85">
              Join 40,000+ readers getting early access to launches, price drops and hands-on reviews.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {benefits.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <form
            className="glass rounded-3xl p-5"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="newsletter-email" className="text-sm font-semibold">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@example.com"
              className="mt-2 min-h-12 w-full rounded-full bg-card px-5 text-sm text-foreground outline-none ring-ring focus-visible:ring-2"
            />
            <button
              type="submit"
              className="mt-3 min-h-12 w-full rounded-full bg-primary-foreground text-sm font-semibold text-primary transition-transform hover:scale-[1.02]"
            >
              Subscribe
            </button>
            <p className="mt-3 text-xs opacity-75">No spam. Unsubscribe anytime.</p>
          </form>
        </div>
      </div>
    </section>
  );
}