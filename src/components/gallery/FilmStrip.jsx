import {
  useEffect,
  useRef,
} from "react";

import { galleryImages } from "@/lib/galleryData";

import useReducedMotion from "@/lib/useReducedMotion";

import sheet from "@/film-sheet.png";

// ============================================
// SMALL CINEMATIC STUDIO SPOTLIGHT
// ============================================

function Lamp({ right = false }) {
  const beamId = right
    ? "filmBeamRight"
    : "filmBeamLeft";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 290"
      className={`
        pointer-events-none
        absolute
        top-0
        z-[2]
        w-[34%]
        overflow-visible
        select-none

        md:w-[24%]
        md:max-w-[420px]

        ${
          right
            ? "right-0 -scale-x-100"
            : "left-0"
        }
      `}
    >
      {/* =====================================
          SOFT WARM LIGHT GRADIENT
      ===================================== */}

      <defs>
        <linearGradient
          id={beamId}
          x1="0%"
          y1="0%"
          x2="70%"
          y2="95%"
        >
          <stop
            offset="0%"
            stopColor="#ffdfa0"
            stopOpacity="0.32"
          />

          <stop
            offset="35%"
            stopColor="#ffe6b0"
            stopOpacity="0.18"
          />

          <stop
            offset="70%"
            stopColor="#ffe8b5"
            stopOpacity="0.07"
          />

          <stop
            offset="100%"
            stopColor="#fff1cd"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>

      {/* =====================================
          DESKTOP LIGHT BEAM
      ===================================== */}

      <path
        className="hidden md:block"
        d="
          M58 69
          L76 49
          L390 169
          L143 286
          Z
        "
        fill={`url(#${beamId})`}
        style={{
          filter: "blur(10px)",
        }}
      />

      {/* =====================================
          MOBILE LIGHT BEAM
      ===================================== */}

      <path
        className="md:hidden"
        d="
          M58 69
          L76 49
          L338 570
          L26 570
          Z
        "
        fill={`url(#${beamId})`}
        style={{
          filter: "blur(12px)",
        }}
      />

      {/* =====================================
          MOUNT ATTACHED TO CAROUSEL
      ===================================== */}

      <path
        d="
          M24 0
          H54
          V6
          H42
          V29
          H36
          V6
          H24
          Z
        "
        fill="#131112"
      />

      {/* =====================================
          SPOTLIGHT BODY
      ===================================== */}

      <g
        transform="translate(48 41) rotate(40)"
        stroke="#484848"
        fill="#171717"
      >
        {/* CAMERA LIGHT BODY */}

        <rect
          x="-26"
          y="-17"
          width="49"
          height="34"
          rx="11"
        />

        {/* FRONT HOUSING */}

        <path
          d="
            M10 -17
            L25 -25
            H37
            V25
            H25
            L10 17
            Z
          "
        />

        {/* BARN DOORS */}

        <path
          d="
            M32 -23
            L55 -37
            L49 -12
            L36 -8
            Z

            M32 23
            L55 37
            L49 12
            L36 8
            Z
          "
        />

        {/* ADJUSTMENT KNOB */}

        <circle
          r="6"
          fill="#303030"
        />

        {/* WARM ILLUMINATED LENS */}

        <ellipse
          cx="37"
          rx="9"
          ry="20"
          fill="#fff2d3"
          stroke="#a99b80"
          strokeWidth="2.5"
          style={{
            filter:
              "drop-shadow(0 0 4px rgba(255,225,160,0.35))",
          }}
        />
      </g>
    </svg>
  );
}

// ============================================
// MOVING CURVED FILMSTRIP
// ============================================

export default function FilmStrip() {
  const canvas = useRef(null);

  const position = useRef(0);

  const reduced = useReducedMotion();

  useEffect(() => {
    const element = canvas.current;

    if (!element) return;

    const ctx = element.getContext("2d");

    // ========================================
    // CREATE OFFSCREEN FILM REEL
    // ========================================

    const reel =
      document.createElement("canvas");

    const pen = reel.getContext("2d");

    if (!ctx || !pen) return;

    // ========================================
    // EXISTING GALLERY PHOTOGRAPHS
    // ========================================

    const frames = galleryImages.map(
      (photo) => ({
        src: photo.src,
      })
    );

    // ========================================
    // ADD FOUR GENERATED PHOTOGRAPHS
    // ========================================

    for (let q = 0; q < 4; q++) {
      frames.splice(q * 3, 0, {
        src: sheet,
        q,
      });
    }

    // ========================================
    // FILM REEL DIMENSIONS
    // ========================================

    reel.width = frames.length * 360;

    reel.height = 308;

    // ========================================
    // BLACK FILM BODY
    // ========================================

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

    for (
      let x = 0;
      x < reel.width;
      x += 60
    ) {
      // Upper perforations

      pen.clearRect(
        x + 10,
        9,
        40,
        21
      );

      // Lower perforations

      pen.clearRect(
        x + 10,
        278,
        40,
        21
      );
    }

    // ========================================
    // ANIMATION VARIABLES
    // ========================================

    let raf = 0;

    let last = 0;

    let visible = false;

    let disposed = false;

    // ========================================
    // DRAW CURVED FILMSTRIP
    // ========================================

    function paint() {
      const width = element.width;

      const height = element.height;

      if (!width || !height) return;

      // Responsive wave height

      const amplitude =
        element.clientWidth < 768
          ? 0.12
          : 0.19;

      const size = height * 0.56;

      const scale = 308 / size;

      // IMPORTANT
      // Keep the canvas completely transparent.

      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      // Draw the film in small vertical slices.

      for (
        let x = 0;
        x < width;
        x += 2
      ) {
        const sourceX =
          (x * scale + position.current) %
          reel.width;

        // Dynamic wave curve

        const y =
          height *
          (
            0.22 -
            amplitude *
              Math.cos(
                (x / width - 0.16) *
                  Math.PI *
                  3
              )
          );

        ctx.drawImage(
          reel,

          sourceX,

          0,

          Math.min(
            2.2 * scale,
            reel.width - sourceX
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
    // LOAD ALL PHOTOGRAPHS
    // ========================================

    frames.forEach(({ src, q }, index) => {
      const image = new Image();

      image.onload = () => {
        if (disposed) return;

        const width = image.naturalWidth;

        const height = image.naturalHeight;

        // Handle gallery photographs and
        // generated four-image sheet.

        const size =
          q == null
            ? Math.min(width, height)
            : width / 2;

        const x =
          q == null
            ? (width - size) / 2
            : (q % 2) * size;

        const y =
          q == null
            ? (height - size) / 2
            : Math.floor(q / 2) * size;

        // Draw photograph into film frame.

        pen.drawImage(
          image,

          x,

          y + size * 0.14,

          size,

          size * 0.72,

          index * 360 + 17,

          38,

          326,

          232
        );

        paint();
      };

      image.src = src;
    });

    // ========================================
    // CONTINUOUS SMOOTH FILM MOVEMENT
    // ========================================

    function tick(time) {
      if (
        !visible ||
        reduced ||
        disposed
      ) {
        return;
      }

      if (last) {
        position.current =
          (
            position.current +
            Math.min(50, time - last) *
              0.11
          ) % reel.width;
      }

      last = time;

      paint();

      raf = requestAnimationFrame(tick);
    }

    // ========================================
    // RESPONSIVE CANVAS SIZE
    // ========================================

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      element.width = Math.max(
        1,
        Math.round(
          element.clientWidth * ratio
        )
      );

      element.height = Math.max(
        1,
        Math.round(
          element.clientHeight * ratio
        )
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
          paint();

          if (!reduced) {
            raf =
              requestAnimationFrame(tick);
          }
        }
      }
    );

    resize.observe(element);

    observer.observe(element);

    // ========================================
    // CLEANUP
    // ========================================

    return () => {
      disposed = true;

      resize.disconnect();

      observer.disconnect();

      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      aria-labelledby="film-strip-heading"
      className="
        relative
        m-0
        w-full
        overflow-hidden

        bg-transparent

        pb-5
        pt-[clamp(88px,9vw,154px)]

        text-center
        text-foreground
      "
    >
      {/* =====================================
          NO GRAY BACKGROUND

          NO GRADIENT BACKGROUND

          USE WEBSITE'S ORIGINAL BACKGROUND
      ===================================== */}

      {/* =====================================
          SMALL LEFT SPOTLIGHT
      ===================================== */}

      <Lamp />

      {/* =====================================
          SMALL RIGHT SPOTLIGHT
      ===================================== */}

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
          id="film-strip-heading"
          className="
            font-heading
            text-3xl
            font-normal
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

        {/* Elegant decorative underline */}

        <div
          aria-hidden="true"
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
        aria-label="A moving filmstrip of wedding and family photographs with four AI-generated samples"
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