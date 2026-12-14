import { useEffect, useRef, useState } from "react";
import { Image } from "@/components/ui/image";
import useReducedMotion from "@/lib/useReducedMotion";

export default function ParallaxImage({ src, alt, className = "", strength = 26 }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      const box = element.getBoundingClientRect();
      const progress = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      const next = Math.max(-strength, Math.min(strength, progress * -strength * 1.4));
      setOffset(Math.round(next));
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced, strength]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-muted ${className}`}>
      <div
        className="absolute inset-0"
        style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
      >
        <Image src={src} alt={alt} className="h-full w-full" />
      </div>
    </div>
  );
}