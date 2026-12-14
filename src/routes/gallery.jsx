import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import TiltFrame from "@/components/site/TiltFrame";
import Lightbox from "@/components/gallery/Lightbox";
import { useOverlay } from "@/components/site/OverlayContext";
import { galleryCategories, galleryImages } from "@/lib/galleryData";

const SHAPE = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/9]",
};

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Our Gallery — Feelora Films and Photography" },
      {
        name: "description",
        content:
          "Wedding, pre-wedding and baby shower photographs from the Feelora studio. Filter by occasion and open any frame full screen.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [category, setCategory] = useState("all");
  const [openIndex, setOpenIndex] = useState(null);
  const triggers = useRef({});
  const lastTrigger = useRef(null);
  const { setLightboxOpen } = useOverlay();

  const items = useMemo(
    () =>
      category === "all" ? galleryImages : galleryImages.filter((image) => image.category === category),
    [category],
  );

  useEffect(() => {
    setLightboxOpen(openIndex !== null);
  }, [openIndex, setLightboxOpen]);

  useEffect(() => () => setLightboxOpen(false), [setLightboxOpen]);

  const openAt = (index) => {
    lastTrigger.current = triggers.current[items[index].id] ?? null;
    setOpenIndex(index);
  };

  const close = () => {
    setOpenIndex(null);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  };

  const go = (step) =>
    setOpenIndex((current) =>
      current === null ? null : (current + step + items.length) % items.length,
    );

  const changeCategory = (next) => {
    setOpenIndex(null);
    setCategory(next);
  };

  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-8 pt-14 md:px-8 md:pt-20 lg:px-12">
        <p className="eyebrow">Our Gallery</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h1 className="max-w-2xl font-heading text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98] tracking-[-0.02em]">
            Frames from real days, <span className="italic">uncropped.</span>
          </h1>
          <FilmLink
            to="/contact"
            search={{ intent: "booking" }}
            className="link-underline font-mono text-[10px] uppercase tracking-[0.22em] text-primary"
          >
            Book a date
          </FilmLink>
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/70">
          Sample work shown while the studio's own archive is being catalogued — every frame here
          is a placeholder for a photograph from your day.
        </p>

        <div role="group" aria-label="Filter gallery by occasion" className="mt-8 flex flex-wrap gap-2">
          {galleryCategories.map((option) => {
            const active = category === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => changeCategory(option.id)}
                aria-pressed={active}
                className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-foreground/70 hover:border-foreground hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 pb-16 md:px-8 md:pb-20 lg:px-12">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((item, index) => (
            <div key={item.id} className="mb-4 break-inside-avoid">
              <button
                type="button"
                ref={(element) => {
                  if (element) triggers.current[item.id] = element;
                }}
                onClick={() => openAt(index)}
                aria-label={`Open image: ${item.caption}`}
                className="group block w-full text-left"
              >
                <TiltFrame className="w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    focalPointX={item.focalPointX}
                    focalPointY={item.focalPointY}
                    className={`w-full ${SHAPE[item.shape] ?? SHAPE.landscape}`}
                  />
                </TiltFrame>
                <span className="mt-2 flex items-baseline justify-between gap-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
                  <span>{item.caption}</span>
                  <span className="shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    View
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>

        <Reveal className="mt-12 border-t border-border pt-6">
          <p className="max-w-2xl text-sm leading-relaxed text-foreground/60">
            The full archive — including films — is shared during an enquiry, once we know which
            kind of day you are planning.
          </p>
        </Reveal>
      </section>

      {openIndex !== null && (
        <Lightbox
          items={items}
          index={openIndex}
          onClose={close}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
        />
      )}
    </>
  );
}