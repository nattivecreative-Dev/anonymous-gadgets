import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export function Stars({ rating, size = "size-3.5" }: { rating: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${size} ${i <= Math.round(rating) ? "fill-current text-violet-glow" : "text-border"}`}
          aria-hidden
        />
      ))}
    </span>
  );
}

export function Countdown({ hours = 12, label }: { hours?: number; label?: string }) {
  const [target] = useState(() => Date.now() + hours * 3600 * 1000);
  const [left, setLeft] = useState(hours * 3600 * 1000);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const parts = [
    { v: Math.floor(left / 3600000), l: "HRS" },
    { v: Math.floor((left / 60000) % 60), l: "MIN" },
    { v: Math.floor((left / 1000) % 60), l: "SEC" },
  ];

  return (
    <div className="flex items-center gap-2">
      {label && <span className="text-xs font-medium text-muted-foreground">{label}</span>}
      <div className="flex gap-1.5">
        {parts.map((p) => (
          <span
            key={p.l}
            className="grid min-w-11 place-items-center rounded-xl px-2 py-1 text-primary-foreground"
            style={{ background: "var(--gradient-brand)" }}
          >
            <span className="text-sm font-bold tabular-nums">{String(p.v).padStart(2, "0")}</span>
            <span className="text-[9px] tracking-widest opacity-80">{p.l}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Pill({
  active,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
        active
          ? "border-transparent bg-primary text-primary-foreground shadow-[var(--shadow-card)]"
          : "border-border hover:-translate-y-0.5 hover:bg-accent"
      } ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function ImagePlaceholder({
  tone,
  label,
  className = "",
}: {
  tone: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`grid place-items-center overflow-hidden text-center ${className}`}
      style={{ background: tone }}
      role="img"
      aria-label={label}
    >
      <span className="px-4 text-[11px] font-medium uppercase tracking-widest text-primary/70">
        {label}
      </span>
    </div>
  );
}