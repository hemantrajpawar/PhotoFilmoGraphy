import { useEffect, useRef, useState } from "react";

import useEmblaCarousel from "embla-carousel-react";

import FilmStrip from "@/components/gallery/FilmStrip";

import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

import Lightbox from "@/components/gallery/Lightbox";

import { useOverlay } from "@/components/site/OverlayContext";

import useReducedMotion from "@/lib/useReducedMotion";

import { galleryImages as photos } from "@/lib/galleryData";

const pad = (number) => String(number).padStart(2, "0");

const arrow = `
  absolute
  top-1/2
  -translate-y-1/2
  grid
  size-11
  place-items-center
  rounded-full
  bg-black/45
  text-white
  transition-all
  duration-300
  hover:text-primary hover:bg-black/80
`;

export default function GalleryPage() {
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

  useEffect(() => {
    setLightboxOpen(open);

    return () => {
      setLightboxOpen(false);
    };
  }, [open, setLightboxOpen]);

  function move(step) {
    api?.scrollTo(
      (index + step + photos.length) % photos.length,

      open || reduced,
    );
  }

  function close() {
    setOpen(false);

    requestAnimationFrame(() => {
      expand.current?.focus({
        preventScroll: true,
      });
    });
  }

  if (!photo) {
    return <h1 className="p-10 font-heading text-4xl">Gallery coming soon</h1>;
  }

  return (
    <>
      <div className="scene relative mx-auto w-[95%] max-w-[1800px] overflow-hidden">
        <section
          aria-label="Our gallery"
          aria-roledescription="carousel"
          className="relative z-10 w-full overflow-hidden rounded-xl bg-card text-foreground"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              move(-1);
            }

            if (event.key === "ArrowRight") {
              move(1);
            }
          }}
        >
          <div ref={viewport} className="overflow-hidden">
            <div className="flex h-[max(315px,calc(var(--panel)*0.61))] touch-pan-y">
              {photos.map((item, i) => (
                <div key={item.id} className="h-full min-w-0 flex-[0_0_100%] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    draggable={false}
                    aria-hidden={i !== index}
                    loading={i < 2 ? "eager" : "lazy"}
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: `${(item.focalPointX ?? 0.5) * 100}% ${
                        (item.focalPointY ?? 0.5) * 100
                      }%`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent md:bg-gradient-to-l md:from-black/85 md:via-black/10"
          />

          <div
            aria-live="polite"
            aria-atomic="true"
            className="pointer-events-none absolute bottom-16 right-6 w-[85%] text-right md:bottom-auto md:right-[7%] md:top-1/2 md:w-[34%] md:-translate-y-1/2"
          >
            <div
              key={photo.id}
              className="drop-shadow-lg motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 motion-safe:duration-500"
            >
              {/* Category and frame number */}

              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary md:text-[11px]">
                {photo.category.replaceAll("-", " ")}

                {" · "}

                {pad(index + 1)}

                {" / "}

                {pad(photos.length)}
              </p>

              {/* Main photograph caption */}

              <h1 className="mt-3 text-balance font-heading text-[clamp(2rem,3.8vw,4.6rem)] font-normal leading-[1.06] tracking-[-0.02em]">
                {photo.caption}
              </h1>
            </div>
          </div>

          <button
            ref={expand}
            type="button"
            aria-label="Open full photograph"
            onClick={() => setOpen(true)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-black/70"
          >
            <Maximize2 size={19} strokeWidth={1.7} />
          </button>

          <button
            type="button"
            aria-label="Previous photograph"
            onClick={() => move(-1)}
            className={arrow + " left-2 md:left-4"}
          >
            <ChevronLeft size={32} strokeWidth={1.7} />
          </button>

          <button
            type="button"
            aria-label="Next photograph"
            onClick={() => move(1)}
            className={arrow + " right-2 md:right-4"}
          >
            <ChevronRight size={32} strokeWidth={1.7} />
          </button>

          <div className="absolute bottom-3 right-1/2 flex translate-x-1/2 rounded-full bg-black/60 px-1 backdrop-blur-sm md:bottom-6 md:right-[7%] md:translate-x-0">
            {photos.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show photograph ${i + 1}`}
                aria-pressed={index === i}
                onClick={() => api?.scrollTo(i)}
                className="grid h-10 min-w-6 place-items-center"
              >
                <span
                  className={`
                    h-1.5
                    rounded-full
                    transition-all
                    duration-500
                    motion-reduce:transition-none

                    ${index === i ? "w-7 bg-primary" : "w-1.5 bg-foreground/60"}
                  `}
                />
              </button>
            ))}
          </div>
        </section>

        <FilmStrip />
        <p className="mx-auto mt-[1dvh] text-center font-mono text-[9px] uppercase tracking-[.2em] text-muted-foreground">
          Sample photographs
        </p>
      </div>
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
