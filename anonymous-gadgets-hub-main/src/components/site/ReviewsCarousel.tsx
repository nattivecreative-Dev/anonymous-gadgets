import { BadgeCheck, Star } from "lucide-react";

const reviews = [
  {
    name: "Chiamaka O.",
    city: "Lagos",
    text: "Ordered the Pixel 9 Pro at 9pm and it arrived before noon the next day. Sealed, original, full warranty card.",
    product: "Pixel 9 Pro XL",
  },
  {
    name: "Tunde A.",
    city: "Abuja",
    text: "The ROG Strix build they recommended handles my 3D renders without throttling. Genuinely helpful advice.",
    product: "ROG Strix G18",
  },
  {
    name: "Ifeoma N.",
    city: "Enugu",
    text: "Bought the PS5 Pro bundle during flash sale. Packaging was premium and the coupon actually stacked.",
    product: "PS5 Pro Bundle",
  },
  {
    name: "Samuel E.",
    city: "Port Harcourt",
    text: "Third laptop from Anonymous Gadgets. Warranty claim on my old Dell was handled in four days.",
    product: "Dell XPS 14",
  },
];

export function ReviewsCarousel() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      <h2 className="text-xl font-bold sm:text-3xl">Loved by 40,000+ customers</h2>
      <p className="mt-1 text-sm text-muted-foreground">Verified buyers, real orders.</p>

      <ul className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        {reviews.map((review) => (
          <li
            key={review.name}
            className="min-w-[85%] snap-start rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:min-w-[420px]"
          >
            <div className="flex gap-0.5 text-violet-glow">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed">{review.text}</p>
            <div className="mt-5 flex items-center gap-3">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold text-primary-foreground"
                style={{ background: "var(--gradient-brand)" }}
                aria-hidden
              >
                {review.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="flex items-center gap-1 truncate text-sm font-semibold">
                  {review.name}
                  <BadgeCheck className="size-4 shrink-0 text-electric" aria-hidden />
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {review.city} · {review.product}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}