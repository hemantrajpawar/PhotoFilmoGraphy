import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import TiltFrame from "@/components/site/TiltFrame";
import { previewImages } from "@/lib/galleryData";

// Individual gallery photograph
function GalleryPhoto({ image, index }) {
  return (
    <Reveal
      delay={index * 80}
      className={
        index === 0
          ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto"
          : "aspect-[3/4] md:aspect-auto"
      }
    >
      <figure
        className="
          group
          relative
          h-full
          overflow-hidden
          bg-muted
        "
      >
        {/* Photograph with corrected frame height */}
        <TiltFrame
          intensity={3}
          className="h-full w-full [&>div]:h-full"
        >
          <Image
            src={image.src}
            alt={image.alt}
            focalPointX={0.5}
            focalPointY={[0.45, 0.32, 0.5][index]}
            className="
              block
              h-full
              w-full
              motion-safe:transition-transform
              motion-safe:duration-700
              motion-safe:group-hover:scale-105
            "
          />
        </TiltFrame>

        {/* Caption with dark gradient */}
        <figcaption
          className="
            pointer-events-none
            absolute
            inset-x-0
            bottom-0
            bg-gradient-to-t
            from-black/85
            via-black/55
            to-transparent
            px-3
            pb-3
            pt-12
            font-mono
            text-[10px]
            uppercase
            leading-relaxed
            tracking-wider
            text-white
            sm:px-5
            sm:pb-5
            sm:text-xs
          "
        >
          {image.caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}

// Main gallery section
export default function GalleryPreview() {
  return (
    <section
      className="
        mx-auto
        max-w-[1440px]
        px-5
        py-16
        md:px-10
        md:py-24
        lg:px-16
        xl:px-20
      "
    >
      {/* Section header */}
      <div
        className="
          flex
          flex-wrap
          items-end
          justify-between
          gap-6
          border-b
          border-border
          pb-8
        "
      >
        <div>
          {/* Gallery label */}
          <p className="eyebrow">
            03 — Our Gallery
          </p>

          {/* Main heading */}
          <h2
            className="
              mt-4
              font-heading
              text-[clamp(2.25rem,5vw,4.5rem)]
              leading-[1.05]
              tracking-tight
            "
          >
            A few frames we
            <br />
            keep coming back to.
          </h2>
        </div>

        {/* Explore gallery button */}
        <FilmLink
          to="/gallery"
          className="
            inline-flex
            items-center
            gap-3
            border
            border-primary/50
            px-5
            py-3
            font-mono
            text-[11px]
            uppercase
            tracking-widest
            text-primary
            transition-colors
            hover:bg-primary
            hover:text-primary-foreground
          "
        >
          Explore Our Gallery

          <ArrowUpRight
            size={16}
            aria-hidden="true"
          />
        </FilmLink>
      </div>

      {/* Gallery image grid */}
      <div
        className="
          mt-8
          grid
          grid-cols-2
          gap-3
          md:mt-12
          md:h-[clamp(440px,50vw,720px)]
          md:grid-cols-3
          md:grid-rows-2
          md:gap-5
        "
      >
        {previewImages.slice(0, 3).map((image, index) => (
          <GalleryPhoto
            key={image.id}
            image={image}
            index={index}
          />
        ))}
      </div>

      {/* Bottom information section */}
      <div
        className="
          mt-8
          flex
          flex-wrap
          items-center
          justify-between
          gap-6
          border-t
          border-border
          pt-8
        "
      >
        {/* Gallery description */}
        <p
          className="
            max-w-xl
            text-base
            leading-relaxed
            text-foreground/70
          "
        >
          Most of what we keep happens between the arranged
          moments — a hand on a shoulder, someone arriving
          late, the room slowly filling up. That is what we
          are watching for.
        </p>

        {/* Photography information */}
        <dl
          className="
            grid
            grid-cols-2
            gap-6
            sm:gap-12
          "
        >
          {/* Location */}
          <div>
            <dt className="eyebrow">
              On location
            </dt>

            <dd className="mt-2 font-heading text-xl">
              Wherever the day is
            </dd>
          </div>

          {/* Format */}
          <div>
            <dt className="eyebrow">
              Format
            </dt>

            <dd className="mt-2 font-heading text-xl">
              Stills and film
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}