import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import TiltFrame from "@/components/site/TiltFrame";
import { previewImages } from "@/lib/galleryData";

// Individual gallery photograph
function GalleryPhoto({ image, index }) {
  return (
    <Reveal delay={index * 80} className={index === 0 ? "col-span-2 min-h-0 md:row-span-2" : "min-h-0"}>
      <figure className="group relative h-full overflow-hidden bg-muted">
        {/* Photograph with corrected frame height */}
        <TiltFrame intensity={3} className="h-full w-full [&>div]:h-full">
          <Image
            src={image.src}
            alt={image.alt}
            focalPointX={0.5}
            focalPointY={[0.45, 0.32, 0.5][index]}
            className="block h-full w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        </TiltFrame>

        {/* Caption with dark gradient */}
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-3 pb-3 pt-12 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-foreground sm:px-5 sm:pb-5 sm:text-[10px]">
          {image.caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}

// Main gallery section
export default function GalleryPreview() {
  return (
    <section className="scene wrap">
      {/* Section header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          {/* Gallery label */}
          <p className="eyebrow">03 — Our Gallery</p>

          {/* Main heading */}
          <h2 className="headline mt-3">
            A few frames we <br className="sm:hidden" />{" "}
            <em className="text-primary">keep coming back to.</em>
          </h2>
        </div>

        {/* Explore gallery button */}
        <FilmLink to="/gallery" className="action-link">
          Explore Our Gallery
          <ArrowUpRight size={16} aria-hidden="true" />
        </FilmLink>
      </div>

      {/* Gallery image grid */}
      <div className="mt-[3dvh] grid h-[min(40dvh,calc(80dvh-16rem))] grid-cols-2 grid-rows-[1.35fr_1fr] gap-3 md:h-[51dvh] md:grid-cols-3 md:grid-rows-2 md:gap-4">
        {previewImages.slice(0, 3).map((image, index) => (
          <GalleryPhoto key={image.id} image={image} index={index} />
        ))}
      </div>

      {/* Bottom information section */}
      <div className="mt-[2dvh] flex items-center justify-between gap-6 border-t border-border pt-[2dvh]">
        {/* Gallery description */}
        <p className="max-w-xl pr-12 text-sm sm:pr-0 leading-relaxed text-foreground/70">
          A hand on a shoulder. A late arrival. A room slowly filling up. We look for the moments between
          portraits.
        </p>

        {/* Photography information */}
        <dl className="hidden shrink-0 grid-cols-2 gap-10 lg:grid">
          {/* Location */}
          <div>
            <dt className="eyebrow">On location</dt>

            <dd className="mt-2 font-heading text-xl">Wherever the day is</dd>
          </div>

          {/* Format */}
          <div>
            <dt className="eyebrow">Format</dt>

            <dd className="mt-2 font-heading text-xl">Stills and film</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
