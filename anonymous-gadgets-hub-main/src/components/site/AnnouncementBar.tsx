import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { announcements } from "@/data/catalog";

function useCountdown(target: number) {
  const [left, setLeft] = useState(target);
  useEffect(() => {
    const t = setInterval(() => setLeft((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const clock = useCountdown(8075);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % announcements.length), 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative overflow-hidden bg-deep text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-xs sm:text-sm">
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-electric/25 px-2.5 py-1 font-medium">
          <Flame className="size-3.5" aria-hidden /> {clock}
        </span>
        <p key={index} className="min-w-0 flex-1 animate-rise truncate">
          {announcements[index]}
        </p>
        <span className="hidden shrink-0 opacity-70 sm:block">Anonymous Gadgets</span>
      </div>
    </div>
  );
}