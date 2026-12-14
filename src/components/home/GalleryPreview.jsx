import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import TiltFrame from "@/components/site/TiltFrame";
import { previewImages } from "@/lib/galleryData";

export default function GalleryPreview() {
  const [large, ...small] = previewImages;

  return (
    <section className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-24 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
        <div>
          <p className="eyebrow">03 — Our Gallery</p>
          <h2 className="mt-4 max-w-xl font-heading text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.02] tracking-[-0.02em]">
            A few frames we keep coming back to.
          </h2>
        </div>
        <FilmLink
          to="/gallery"
          className="link-underline font-mono text-[10px] uppercase tracking-[0.22em] text-primary"
        >
          Explore Our Gallery
        </FilmLink>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-6">
        <Reveal className="md:col-span-8">
          <figure>
            <TiltFrame className="w-full">
              <Image
                src={large.src}
                alt={large.alt}
                focalPointX={0.5}
                focalPointY={0.45}
                className="aspect-[4/3] w-full"
              />
            </TiltFrame>
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {large.caption}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="mt-6 md:col-span-8 md:mt-10">
          <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-[1fr_auto] sm:items-start">
            <p className="max-w-md text-sm leading-relaxed text-foreground/70">
              Most of what we keep happens between the arranged moments — a hand on a shoulder,
              someone arriving late, the room slowly filling up. That is what we are watching for.
            </p>
            <dl className="flex gap-8 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
              <div>
                <dt>On location</dt>
                <dd className="mt-1 text-foreground">Wherever the day is</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd className="mt-1 text-foreground">Stills and film</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <div className="grid gap-4 md:col-span-4 md:gap-6">
          {small.map((image, index) => (
            <Reveal key={image.id} delay={index * 80}>
              <figure>
                <TiltFrame className="w-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    className="aspect-[3/4] w-full"
                    focalPointX={0.5}
                    focalPointY={0.4}
                  />
                </TiltFrame>
                <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {image.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}