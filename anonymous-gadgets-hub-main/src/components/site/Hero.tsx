import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { heroSlides, naira } from "@/data/catalog";

export function Hero() {
  const [active, setActive] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % heroSlides.length), 5500);
    return () => clearInterval(t);
  }, []);

  const slide = heroSlides[active]!;

  useEffect(() => {
    setImgFailed(false);
  }, [active]);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <div
        className="relative overflow-hidden rounded-[2rem] p-6 text-primary-foreground shadow-[var(--shadow-float)] sm:p-10 lg:p-14"
        style={{ background: slide.tone, transition: "background 900ms ease" }}
      >
        <div className="pointer-events-none absolute inset-0 surface-glow" aria-hidden />
        <span
          className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-electric/30 blur-3xl"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute -bottom-24 left-1/3 size-64 rounded-full bg-lavender/25 blur-3xl"
          aria-hidden
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div key={slide.title} className="animate-rise">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-80">
              {slide.eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-4 max-w-md text-sm opacity-85 sm:text-base">{slide.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold sm:text-3xl">{naira(slide.price)}</span>
              <span className="text-sm line-through opacity-60">{naira(slide.oldPrice)}</span>
              <span className="rounded-full bg-primary-foreground px-3 py-1 text-xs font-bold text-primary">
                {slide.discount}
              </span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-foreground px-6 text-sm font-semibold text-primary transition-transform hover:scale-[1.03]"
              >
                Buy Now <ArrowRight className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                className="inline-flex min-h-12 items-center rounded-full border border-primary-foreground/40 px-6 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full animate-float overflow-hidden rounded-3xl border border-primary-foreground/20 bg-primary-foreground/10 backdrop-blur-md">
            {!imgFailed ? (
              <img
                src={slide.image}
                alt={slide.title}
                onError={() => setImgFailed(true)}
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <span className="absolute inset-0 grid place-items-center px-6 text-center text-xs font-medium uppercase tracking-[0.3em] opacity-70">
                {slide.title} image placeholder
              </span>
            )}
          </div>
        </div>

        <div className="relative mt-8 flex gap-2">
          {heroSlides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Show ${s.title}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-10 bg-primary-foreground" : "w-4 bg-primary-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}