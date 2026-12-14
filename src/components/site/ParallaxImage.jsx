import { useEffect, useRef } from "react";
import useReducedMotion from "@/lib/useReducedMotion";

export default function ParallaxImage({
  src,
  alt,
  className = "",
  strength = 1,
}) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  const reduced = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;

    if (!container || !image || reduced) return;

    let frame = 0;

    const updateParallax = () => {
      frame = 0;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Skip calculations when completely outside the viewport
      if (
        rect.bottom < 0 ||
        rect.top > viewportHeight
      ) {
        return;
      }

      const speed = Math.min(1, Math.max(0, strength));

      // Keep the photograph large enough to cover the viewport
      const imageHeight =
        Math.max(viewportHeight, rect.height) + 4;

      // Calculate the center of the visible viewport
      const viewportCenter = viewportHeight / 2;

      // Calculate the center of the photograph container
      const containerCenter =
        rect.top + rect.height / 2;

      // Continuous parallax movement
      const offset =
        (viewportCenter - containerCenter) * speed;

      image.style.height = `${imageHeight}px`;

      image.style.transform = `
        translate3d(
          0,
          calc(-50% + ${offset}px),
          0
        )
      `;
    };

    const handleScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();

    const resizeObserver = new ResizeObserver(
      handleScroll
    );

    resizeObserver.observe(container);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      resizeObserver.disconnect();

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      cancelAnimationFrame(frame);

      image.style.removeProperty("height");
      image.style.removeProperty("transform");
    };
  }, [reduced, strength]);

  return (
    <div
      ref={containerRef}
      className={`
        relative
        isolate
        overflow-hidden
        bg-black
        ${className}
      `}
    >
      {/* Full parallax photograph */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        draggable={false}
        className="
          pointer-events-none
          absolute
          left-0
          top-1/2
          h-full
          w-full
          -translate-y-1/2
          object-cover
          object-center
          will-change-transform
        "
      />

      {/* Cinematic gradient */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          z-[1]
          bg-gradient-to-t
          from-black/60
          via-black/10
          to-black/10
        "
      />
    </div>
  );
}