import { useCallback, useEffect, useRef, useState } from "react";
import { Image } from "@/components/ui/image";
import useReducedMotion from "@/lib/useReducedMotion";

const BASE = "/images/";

export const heroFrames = [
  {
    id: "ceremony",
    src: `${BASE}fd7fad4ca1412028d4799ff992ca391e_generated_image.png`,
    alt: "Sample photograph: a couple exchanging a glance during an outdoor ceremony",
    code: "01 · Ceremony",
    width: "w-[78vw] sm:w-[55vw] lg:w-[min(46vw,76dvh)]",
  },
  {
    id: "wind",
    src: `${BASE}60b21dcecea1c77e0d25cdac1e75d561_generated_image.png`,
    alt: "Sample photograph: a windblown pre-wedding portrait on a hillside",
    code: "02 · Pre-wedding",
    width: "w-[52vw] sm:w-[35vw] lg:w-[min(30vw,48dvh)]",
  },
  {
    id: "veil",
    src: `${BASE}e3d6f2f430c40e0ce3b3fd085350cbb5_generated_image.png`,
    alt: "Sample photograph: hands adjusting a lace veil",
    code: "03 · The veil",
    width: "w-[70vw] sm:w-[400px] lg:w-[470px]",
  },
  {
    id: "shower",
    src: `${BASE}a4b1529a11b0270991b19308935a2eac_generated_image.png`,
    alt: "Sample photograph: a family gathered in a sunlit room at a baby shower",
    code: "04 · Baby shower",
    width: "w-[74vw] sm:w-[420px] lg:w-[520px]",
  },
];

function ReelStrip({ frames, decorative = false, toned = false }) {
  return (
    <div className="film-strip relative flex h-full w-max select-none bg-[#090907]">
      <div
        className="film-edge pointer-events-none absolute inset-x-0 top-[3px] h-[7px]"
        aria-hidden="true"
      />
      <div
        className="film-edge pointer-events-none absolute inset-x-0 bottom-[3px] h-[7px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-[12px] h-[13px] sprockets"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[12px] h-[13px] sprockets"
        aria-hidden="true"
      />
      {[0, 1].map((copy) => (
        <div key={copy} className="flex h-full items-stretch">
          {frames.map((frame, index) => (
            <div
              key={`${copy}-${frame.id}`}
              className={`relative h-full shrink-0 border-r border-white/[0.07] px-[8px] py-[36px] ${frame.width}`}
            >
              <Image
                src={frame.src}
                alt={decorative || copy === 1 ? "" : frame.alt}
                fittingType="fill"
                className={`h-full w-full ${toned ? "saturate-[.72] sepia-[.18]" : ""}`}
              />
              <span className="pointer-events-none absolute bottom-[42px] left-[17px] font-mono text-[9px] uppercase tracking-[0.22em] text-white drop-shadow-[0_1px_3px_black]">
                {frame.code}
              </span>
              <span className="pointer-events-none absolute right-[12px] top-[27px] font-mono text-[7px] tracking-[0.2em] text-white/30">
                {String(copy * frames.length + index + 1).padStart(2, "0")}A
              </span>
            </div>
          ))}
        </div>
      ))}
      <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
    </div>
  );
}

export default function FilmReel() {
  const viewportRef = useRef(null);
  const hideTimer = useRef(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [point, setPoint] = useState({ x: 0, y: 0, radius: 220, active: false });

  const reveal = useCallback((clientX, clientY, linger = false) => {
    const element = viewportRef.current;
    if (!element) return;
    const box = element.getBoundingClientRect();
    const radius = Math.max(110, Math.min(250, box.width * 0.3));
    setPoint({ x: clientX - box.left, y: clientY - box.top, radius, active: true });
    if (linger) {
      clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => {
        setPoint((previous) => ({ ...previous, active: false }));
      }, 1800);
    }
  }, []);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const mask = point.active
    ? `radial-gradient(circle ${point.radius}px at ${point.x}px ${point.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 36%, rgba(0,0,0,0) 72%)`
    : "radial-gradient(circle 0px at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)";

  const trackStyle = reduced
    ? { transform: "translate3d(0, 0, 0)" }
    : {
        animation: "reel-drift 38s linear infinite",
        animationPlayState: paused ? "paused" : "running",
      };

  return (
    <div
      ref={viewportRef}
      className="relative h-[clamp(8rem,calc(55dvh-11rem),31dvh)] sm:h-[32dvh] w-full overflow-hidden bg-background shadow-2xl lg:h-[min(57dvh,40vw,44rem)]"
      onPointerMove={(event) => reveal(event.clientX, event.clientY)}
      onPointerLeave={() => setPoint((previous) => ({ ...previous, active: false }))}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        if (touch) reveal(touch.clientX, touch.clientY, true);
      }}
      onTouchMove={(event) => {
        const touch = event.touches[0];
        if (touch) reveal(touch.clientX, touch.clientY, true);
      }}
    >
      <div className="reel-track absolute inset-y-0 left-0 w-max" style={trackStyle}>
        <ReelStrip frames={heroFrames} toned />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          WebkitMaskImage: mask,
          maskImage: mask,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        <div className="reel-track absolute inset-y-0 left-0 w-max" style={trackStyle}>
          <ReelStrip frames={heroFrames} decorative />
        </div>
      </div>

      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="absolute top-11 right-4 z-20 border border-primary/40 bg-black/75 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/80 transition-colors hover:border-primary hover:text-primary"
        >
          {paused ? "Play reel" : "Pause reel"}
        </button>
      )}
    </div>
  );
}
