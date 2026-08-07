import { brands } from "@/data/catalog";

export function BrandMarquee() {
  const row = [...brands, ...brands];

  return (
    <section className="mt-14 border-y border-border bg-secondary/60 py-10">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-xl font-bold sm:text-3xl">Shop by Brand</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Official logos drop into these placeholders without changing the layout.
        </p>
      </div>

      <div className="group mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-4 group-hover:[animation-play-state:paused]">
          {row.map((brand, i) => (
            <li key={`${brand.name}-${i}`}>
              <a
                href={brand.url}
                target="_blank"
                rel="noreferrer noopener"
                className="flex h-20 w-40 flex-col items-center justify-center gap-1 rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-primary/30"
              >
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  logo
                </span>
                <span className="text-sm font-semibold">{brand.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}