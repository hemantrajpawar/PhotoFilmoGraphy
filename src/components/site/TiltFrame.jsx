import { useRef, useState } from "react";
import useReducedMotion from "@/lib/useReducedMotion";

// Gives a photograph real perspective: it tilts toward the pointer, lifts off
// the page and catches a soft light sweep, the way a print does under a lamp.
export default function TiltFrame({ children, className = "", intensity = 7 }) {
  const frameRef = useRef(null);
  const [state, setState] = useState({ active: false, x: 0, y: 0, sx: 50, sy: 50 });
  const reduced = useReducedMotion();

  const handleMove = (event) => {
    if (reduced || event.pointerType === "touch") return;
    const frame = frameRef.current;
    if (!frame) return;
    const box = frame.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const px = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    const py = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
    setState({
      active: true,
      x: (0.5 - py) * intensity * 2,
      y: (px - 0.5) * intensity * 2,
      sx: px * 100,
      sy: py * 100,
    });
  };

  const reset = () => setState({ active: false, x: 0, y: 0, sx: 50, sy: 50 });

  return (
    <div className={`relative ${className}`} style={{ perspective: "1100px" }}>
      <div
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className="relative transition-transform duration-500 ease-out will-change-transform"
        style={{
          transform: `rotateX(${state.x}deg) rotateY(${state.y}deg) translateZ(${
            state.active ? 14 : 0
          }px) scale(${state.active ? 1.02 : 1})`,
          transformStyle: "preserve-3d",
          boxShadow: state.active
            ? "0 30px 60px -28px rgba(16,16,16,0.55)"
            : "0 12px 30px -24px rgba(16,16,16,0.4)",
        }}
      >
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(65% 65% at ${state.sx}% ${state.sy}%, rgba(247,244,238,0.3), rgba(247,244,238,0) 72%)`,
            mixBlendMode: "soft-light",
          }}
        />
      </div>
    </div>
  );
}