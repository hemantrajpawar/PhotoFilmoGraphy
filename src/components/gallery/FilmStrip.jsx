import { useEffect, useRef, useState } from "react";

import { galleryImages } from "@/lib/galleryData";
import useReducedMotion from "@/lib/useReducedMotion";

import sheet from "@/film-sheet.png";

// ============================================
// SOFT CINEMATIC SPOTLIGHT
// ============================================

function Lamp({ right = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 290"
      className={`
        pointer-events-none
        absolute
        top-0
        z-[2]
        w-[52%]
        overflow-visible
        md:w-[42%]
        ${
          right
            ? "right-0 -scale-x-100"
            : "left-0"
        }
      `}
    >
      {/* Soft warm spotlight */}
      <defs>
        <linearGradient
          id={right ? "beamR" : "beamL"}
          x2="70%"
          y2="95%"
        >
          <stop
            offset="0%"
            stopColor="#fff1c9"
            stopOpacity="0.32"
          />

          <stop
            offset="40%"
            stopColor="#fff0c2"
            stopOpacity="0.18"
          />

          <stop
            offset="75%"
            stopColor="#ffe8a8"
            stopOpacity="0.07"
          />

          <stop
            offset="100%"
            stopColor="#fff4d6"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>

      {/* Desktop beam */}
      <path
        className="hidden md:block"
        d="M58 69 L76 49 L390 169 L143 286 Z"
        fill={
          right
            ? "url(#beamR)"
            : "url(#beamL)"
        }
        style={{
          filter: "blur(10px)",
        }}
      />

      {/* Mobile beam */}
      <path
        className="md:hidden"
        d="M58 69 L76 49 L338 570 L26 570 Z"
        fill={
          right
            ? "url(#beamR)"
            : "url(#beamL)"
        }
        style={{
          filter: "blur(12px)",
        }}
      />

      {/* Mount attached directly to carousel */}
      <path
        d="M24 0H54V6H42V29H36V6H24Z"
        fill="#131112"
      />

      {/* Spotlight body */}
      <g
        transform="translate(48 41) rotate(40)"
        stroke="#484848"
        fill="#171717"
      >
        <rect
          x="-26"
          y="-17"
          width="49"
          height="34"
          rx="11"
        />

        {/* Front housing */}
        <path
          d="M10 -17L25 -25H37V25H25L10 17Z"
        />

        {/* Barn doors */}
        <path
          d="
            M32 -23
            L55 -37
            L49 -12
            L36 -8Z

            M32 23
            L55 37
            L49 12
            L36 8Z
          "
        />

        {/* Adjustment knob */}
        <circle
          r="6"
          fill="#303030"
        />

        {/* Warm illuminated lens */}
        <ellipse
          cx="37"
          rx="9"
          ry="20"
          fill="#fff2d3"
          stroke="#a99b80"
          strokeWidth="2.5"
          style={{
            filter:
              "drop-shadow(0 0 5px rgba(255,225,160,0.4))",
          }}
        />
      </g>
    </svg>
  );
}

// ============================================
// MOVING FILMSTRIP
// ============================================

export default function FilmStrip() {
  const canvas = useRef(null);
  const position = useRef(0);
  const running = useRef(false);

  const [paused, setPaused] = useState(false);

  const reduced = useReducedMotion();

  useEffect(() => {
    running.current = !paused;
  }, [paused]);

  useEffect(() => {
    const el = canvas.current;

    if (!el) return;

    const ctx = el.getContext("2d");

    const reel = document.createElement("canvas");

    const pen = reel.getContext("2d");

    if (!ctx || !pen) return;

    // ========================================
    // EXISTING GALLERY PHOTOGRAPHS
    // ========================================

    const frames = galleryImages.map((photo) => ({
      src: photo.src,
    }));

    // ========================================
    // GENERATED PHOTOGRAPHS
    // ========================================

    for (let q = 0; q < 4; q++) {
      frames.splice(q * 3, 0, {
        src: sheet,
        q,
      });
    }

    // ========================================
    // FILM DIMENSIONS
    // ========================================

    reel.width = frames.length * 360;
    reel.height = 308;

    // Black film material
    pen.fillStyle = "#080708";

    pen.fillRect(
      0,
      0,
      reel.width,
      reel.height
    );

    // ========================================
    // TRANSPARENT FILM PERFORATIONS
    // ========================================

    for (let x = 0; x < reel.width; x += 60) {
      // Top perforations
      pen.clearRect(
        x + 10,
        9,
        40,
        21
      );

      // Bottom perforations
      pen.clearRect(
        x + 10,
        278,
        40,
        21
      );
    }

    let raf;

    let last = 0;

    let visible = false;

    let disposed = false;

    // ========================================
    // DRAW CURVED FILMSTRIP
    // ========================================

    function paint() {
      const w = el.width;
      const h = el.height;

      const amplitude =
        el.clientWidth < 768 ? 0.12 : 0.19;

      const size = h * 0.56;

      const scale = 308 / size;

      // Keep canvas background transparent
      ctx.clearRect(0, 0, w, h);

      for (let x = 0; x < w; x += 2) {
        const sx =
          (x * scale + position.current) %
          reel.width;

        const y =
          h *
          (
            0.22 -
            amplitude *
              Math.cos(
                (x / w - 0.16) *
                  Math.PI *
                  3
              )
          );

        ctx.drawImage(
          reel,

          sx,
          0,

          Math.min(
            2.2 * scale,
            reel.width - sx
          ),

          308,

          x,
          y,

          2.2,
          size
        );
      }
    }

    // ========================================
    // LOAD PHOTOGRAPHS INTO FILM
    // ========================================

    frames.forEach(({ src, q }, i) => {
      const img = new Image();

      img.onload = () => {
        if (disposed) return;

        const w = img.naturalWidth;
        const h = img.naturalHeight;

        const s =
          q == null
            ? Math.min(w, h)
            : w / 2;

        const x =
          q == null
            ? (w - s) / 2
            : (q % 2) * s;

        const y =
          q == null
            ? (h - s) / 2
            : Math.floor(q / 2) * s;

        pen.drawImage(
          img,

          x,
          y + s * 0.14,

          s,
          s * 0.72,

          i * 360 + 17,
          38,

          326,
          232
        );

        paint();
      };

      img.src = src;
    });

    // ========================================
    // CONTINUOUS ANIMATION
    // ========================================

    function tick(time) {
      if (!visible || reduced) return;

      if (last && running.current) {
        position.current =
          (
            position.current +
            Math.min(50, time - last) * 0.11
          ) % reel.width;
      }

      last = time;

      if (running.current) {
        paint();
      }

      raf = requestAnimationFrame(tick);
    }

    // ========================================
    // RESPONSIVE CANVAS
    // ========================================

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(
        window.devicePixelRatio,
        2
      );

      el.width = Math.max(
        1,
        Math.round(el.clientWidth * ratio)
      );

      el.height = Math.max(
        1,
        Math.round(el.clientHeight * ratio)
      );

      paint();
    });

    // ========================================
    // ANIMATE ONLY WHEN VISIBLE
    // ========================================

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        cancelAnimationFrame(raf);

        last = 0;

        if (visible) {
          raf = requestAnimationFrame(tick);
        }
      }
    );

    resize.observe(el);

    observer.observe(el);

    return () => {
      disposed = true;

      resize.disconnect();

      observer.disconnect();

      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
  className="
    relative
    m-0
    w-full
    overflow-hidden
    bg-[#c9c7c4]
    pb-6
    pt-[clamp(92px,12vw,200px)]
    text-center
    text-foreground
  "
>
      {/* =====================================
          SUBTLE GREY GRADIENT BACKGROUND
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          bg-gradient-to-b
          from-[#c9c7c4]
          via-[#d6d4d1]
          to-[#e5e3df]
        "
      />

      {/* =====================================
          LEFT AND RIGHT SPOTLIGHTS
      ===================================== */}

      <Lamp />

      <Lamp right />

      {/* =====================================
          SECTION HEADING
      ===================================== */}

      <div
        className="
          absolute
          inset-x-0
          top-[8%]
          z-10
          flex
          flex-col
          items-center
        "
      >
        <h2
          className="
            font-heading
            text-3xl
            italic
            leading-none
            tracking-[-0.02em]
            text-[#171717]
            md:text-5xl
            lg:text-6xl
          "
        >
          On film
        </h2>

        {/* Decorative underline */}
        <div
          className="
            mt-4
            h-px
            w-14
            bg-primary/50
          "
        />
      </div>

      {/* =====================================
          DYNAMIC CURVED FILMSTRIP
      ===================================== */}

      <canvas
        ref={canvas}
        role="img"
        aria-label="
          A winding strip of wedding and family
          photographs with four AI-generated samples
        "
        className="
          relative
          z-[1]
          block
          h-[clamp(185px,20vw,360px)]
          w-full
          bg-transparent
        "
      />

     
    </section>
  );
}
