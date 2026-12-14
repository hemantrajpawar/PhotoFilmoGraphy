import { useEffect, useRef, useState } from "react";
import useReducedMotion from "@/lib/useReducedMotion";

const TARGET_YEARS = 5;
const TARGET_ORDERS = 500;

export default function StatsSection() {
  const ref = useRef(null);
  const started = useRef(false);
  const reduced = useReducedMotion();
  const [years, setYears] = useState(0);
  const [orders, setOrders] = useState(0);

  useEffect(() => {
    if (reduced) {
      setYears(TARGET_YEARS);
      setOrders(TARGET_ORDERS);
      return;
    }
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();
        const start = performance.now();
        const duration = 1500;
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setYears(Math.round(TARGET_YEARS * eased));
          setOrders(Math.round(TARGET_ORDERS * eased));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section ref={ref} className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
      <div className="grid gap-10 md:grid-cols-2 md:divide-x md:divide-border">
        <div className="md:pr-10 lg:pr-16">
          <p className="font-heading text-[clamp(3.6rem,9vw,7rem)] leading-none tracking-[-0.03em] tabular-nums">
            <span className="inline-block min-w-[1ch]">{years}</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/70">
            years of studio work — on location, out on the road, and in other people's living
            rooms.
          </p>
        </div>
        <div className="md:pl-10 lg:pl-16">
          <p className="font-heading text-[clamp(3.6rem,9vw,7rem)] leading-none tracking-[-0.03em] tabular-nums">
            <span className="inline-block min-w-[3ch]">{orders}</span>
            <span className="text-primary">+</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/70">
            orders photographed — weddings, portraits, and family celebrations.
          </p>
        </div>
      </div>
    </section>
  );
}