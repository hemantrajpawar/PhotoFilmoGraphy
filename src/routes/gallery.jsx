import {
  useEffect,
  useRef,
  useState,
} from "react";

import { createFileRoute } from "@tanstack/react-router";

import useEmblaCarousel from "embla-carousel-react";

import FilmStrip from "@/components/gallery/FilmStrip";

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import Lightbox from "@/components/gallery/Lightbox";

import FilmLink from "@/components/site/FilmLink";

import { useOverlay } from "@/components/site/OverlayContext";

import useReducedMotion from "@/lib/useReducedMotion";

import {
  galleryImages as photos,
} from "@/lib/galleryData";

// ============================================
// GALLERY ROUTE
// ============================================

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      {
        title:
          "Our Gallery — Feelora Films and Photography",
      },
    ],
  }),

  component: GalleryPage,
});

// ============================================
// FORMAT FRAME NUMBERS
// ============================================

const pad = (number) =>
  String(number).padStart(2, "0");

// ============================================
// CAROUSEL ARROW STYLING
// ============================================

const arrow = `
  absolute
  top-1/2
  -translate-y-1/2
  grid
  size-11
  place-items-center
  rounded-full
  bg-black/25
  text-white
  transition-all
  duration-300
  hover:bg-black/60
`;

// ============================================
// MAIN GALLERY PAGE
// ============================================

function GalleryPage() {
  const reduced = useReducedMotion();

  const [viewport, api] = useEmblaCarousel({
    loop: true,
    duration: reduced ? 0 : 30,
  });

  const [index, setIndex] = useState(0);

  const [open, setOpen] = useState(false);

  const expand = useRef(null);

  const { setLightboxOpen } = useOverlay();

  const photo = photos[index];

  // ==========================================
  // SYNC ACTIVE PHOTOGRAPH
  // ==========================================

  useEffect(() => {
    if (!api) return;

    const sync = () => {
      setIndex(api.selectedScrollSnap());
    };

    sync();

    api.on("select", sync);

    return () => {
      api.off("select", sync);
    };
  }, [api]);

  // ==========================================
  // LIGHTBOX STATE
  // ==========================================

  useEffect(() => {
    setLightboxOpen(open);

    return () => {
      setLightboxOpen(false);
    };
  }, [open, setLightboxOpen]);

  // ==========================================
  // PREVIOUS AND NEXT PHOTOGRAPH
  // ==========================================

  function move(step) {
    api?.scrollTo(
      (index + step + photos.length) %
        photos.length,

      open || reduced
    );
  }

  // ==========================================
  // CLOSE FULLSCREEN
  // ==========================================

  function close() {
    setOpen(false);

    requestAnimationFrame(() => {
      expand.current?.focus({
        preventScroll: true,
      });
    });
  }

  // ==========================================
  // EMPTY GALLERY FALLBACK
  // ==========================================

  if (!photo) {
    return (
      <h1 className="p-10 font-heading text-4xl">
        Gallery coming soon
      </h1>
    );
  }

  return (
    <>
      {/* =====================================
          MAIN GALLERY CONTAINER

          GRAY BACKGROUND REMOVED
      ===================================== */}

      <div
        className="
          relative
          mx-auto
          mb-6
          mt-4
          w-[96%]
          max-w-[1800px]
          overflow-hidden
          rounded-[24px]
          bg-transparent
        "
      >
        {/* ===================================
            CINEMATIC CAROUSEL
        =================================== */}

        <section
          aria-label="Our gallery"
          aria-roledescription="carousel"
          className="
            relative
            z-10
            w-full
            overflow-hidden
            rounded-[24px]
            bg-[#131112]
            text-white
          "
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              move(-1);
            }

            if (event.key === "ArrowRight") {
              move(1);
            }
          }}
        >
          {/* =================================
              CAROUSEL PHOTOGRAPHS
          ================================= */}

          <div
            ref={viewport}
            className="overflow-hidden"
          >
            <div
              className="
                flex
                h-[clamp(460px,72svh,700px)]
                touch-pan-y
                md:h-[clamp(440px,47vw,820px)]
              "
            >
              {photos.map((item, i) => (
                <img
                  key={item.id}
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  aria-hidden={i !== index}
                  loading={
                    i < 2 ? "eager" : "lazy"
                  }
                  className="
                    h-full
                    min-w-0
                    flex-[0_0_100%]
                    object-cover
                  "
                  style={{
                    objectPosition: `${
                      (item.focalPointX ?? 0.5) *
                      100
                    }% ${
                      (item.focalPointY ?? 0.5) *
                      100
                    }%`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* =================================
              CINEMATIC DARK OVERLAY
          ================================= */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-black/90
              via-black/15
              to-transparent
              md:bg-gradient-to-l
              md:from-black/85
              md:via-black/10
            "
          />

          {/* =================================
              RIGHT SIDE DYNAMIC TEXT
          ================================= */}

          <div
            aria-live="polite"
            aria-atomic="true"
            className="
              pointer-events-none
              absolute
              bottom-16
              right-6
              w-[85%]
              text-right
              md:bottom-auto
              md:right-[7%]
              md:top-1/2
              md:w-[34%]
              md:-translate-y-1/2
            "
          >
            <div
              key={photo.id}
              className="
                drop-shadow-lg
                motion-safe:animate-in
                motion-safe:fade-in
                motion-safe:slide-in-from-right-4
                motion-safe:duration-500
              "
            >
              {/* Category and frame number */}

              <p
                className="
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.2em]
                  text-white/85
                  md:text-[11px]
                "
              >
                {photo.category.replaceAll(
                  "-",
                  " "
                )}

                {" · "}

                {pad(index + 1)}

                {" / "}

                {pad(photos.length)}
              </p>

              {/* Main photograph caption */}

              <h1
                className="
                  mt-3
                  text-balance
                  font-heading
                  text-[clamp(2rem,3.8vw,4.6rem)]
                  font-normal
                  leading-[1.06]
                  tracking-[-0.02em]
                "
              >
                {photo.caption}
              </h1>
            </div>
          </div>

          {/* =================================
              FULLSCREEN BUTTON
          ================================= */}

          <button
            ref={expand}
            type="button"
            aria-label="Open full photograph"
            onClick={() => setOpen(true)}
            className="
              absolute
              right-4
              top-4
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-black/40
              text-white
              backdrop-blur-sm
              transition-all
              duration-300
              hover:scale-105
              hover:bg-black/70
            "
          >
            <Maximize2
              size={19}
              strokeWidth={1.7}
            />
          </button>

          {/* =================================
              PREVIOUS PHOTOGRAPH
          ================================= */}

          <button
            type="button"
            aria-label="Previous photograph"
            onClick={() => move(-1)}
            className={
              arrow + " left-2 md:left-4"
            }
          >
            <ChevronLeft
              size={32}
              strokeWidth={1.7}
            />
          </button>

          {/* =================================
              NEXT PHOTOGRAPH
          ================================= */}

          <button
            type="button"
            aria-label="Next photograph"
            onClick={() => move(1)}
            className={
              arrow + " right-2 md:right-4"
            }
          >
            <ChevronRight
              size={32}
              strokeWidth={1.7}
            />
          </button>

          {/* =================================
              CAROUSEL INDICATORS
          ================================= */}

          <div
            className="
              absolute
              bottom-3
              right-1/2
              flex
              translate-x-1/2
              rounded-full
              bg-black/35
              px-1
              backdrop-blur-sm
              md:bottom-6
              md:right-[7%]
              md:translate-x-0
            "
          >
            {photos.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show photograph ${
                  i + 1
                }`}
                aria-pressed={index === i}
                onClick={() =>
                  api?.scrollTo(i)
                }
                className="
                  grid
                  h-10
                  min-w-6
                  place-items-center
                "
              >
                <span
                  className={`
                    h-2
                    rounded-full
                    transition-all
                    duration-500
                    motion-reduce:transition-none

                    ${
                      index === i
                        ? "w-9 bg-black"
                        : "w-2 bg-white/70"
                    }
                  `}
                />
              </button>
            ))}
          </div>
        </section>

        {/* ===================================
            TRANSPARENT MOVING FILMSTRIP
        =================================== */}

        <FilmStrip />
      </div>

      {/* =====================================
          GALLERY FOOTER
      ===================================== */}

      <div
        className="
          mx-auto
          mb-8
          flex
          w-[96%]
          max-w-[1800px]
          flex-wrap
          justify-between
          gap-3
          text-sm
        "
      >
        <p>
          Sample photographs. Ask us about the
          full archive and films.
        </p>

        <FilmLink
          to="whatsapp"
          search={{
            intent: "booking",
          }}
          className="
            link-underline
            text-primary
          "
        >
          Book a date
        </FilmLink>
      </div>

      {/* =====================================
          FULLSCREEN LIGHTBOX
      ===================================== */}

      {open && (
        <Lightbox
          items={photos}
          index={index}
          onClose={close}
          onPrev={() => move(-1)}
          onNext={() => move(1)}
        />
      )}
    </>
  );
}