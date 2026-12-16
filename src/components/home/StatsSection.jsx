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
    <dl ref={ref} className="flex items-center gap-6 sm:gap-14">
      {[
        [years, "Years in the studio"],
        [orders + "+", "Stories captured"],
      ].map(([value, label]) => (
        <div
          key={label}
          className="flex flex-col-reverse gap-1 sm:flex-row-reverse sm:items-center sm:gap-4"
        >
          <dt className="max-w-[8rem] font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground sm:text-[10px]">
            {label}
          </dt>
          <dd className="font-heading text-[clamp(2rem,5.5dvh,4rem)] leading-none text-primary tabular-nums">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
