import { useEffect, useRef, useState } from "react";

import { Pause, Play, Plus, Camera, Clapperboard } from "lucide-react";

import { Image } from "@/components/ui/image";

import MusicPlayer from "@/components/home/MusicPlayer";

import FilmLink from "@/components/site/FilmLink";

import useReducedMotion from "@/lib/useReducedMotion";

import { galleryImages } from "@/lib/galleryData";

import { studioServices, outsourceService, wedding } from "@/lib/servicesData";

function WeddingBanner() {
  const video = useRef(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const src = import.meta.env.VITE_WEDDING_VIDEO;

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) player.pause();
        else if (!reduced) player.play().catch(() => setPlaying(false));
      },
      { threshold: 0.4 },
    );
    observer.observe(player);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section
      id="wedding"
      aria-label="Wedding Events"
      className="scene relative isolate justify-end overflow-hidden bg-black"
    >
      <img
        src={wedding.image}
        alt={wedding.imageAlt}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      {src && !failed && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          preload="metadata"
          poster={wedding.image}
          onError={() => setFailed(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/25 to-transparent" />
      <div className="wrap mb-[5dvh]">
        <p className="eyebrow text-foreground">Ceremony &amp; reception</p>
        <h2 className="mt-3 font-heading text-[clamp(4rem,9vw,9rem)] leading-none tracking-tight">
          Wedding <em className="text-primary">Events</em>
        </h2>
        <p className="mt-4 max-w-sm leading-relaxed text-foreground/85">{wedding.short}</p>
        <FilmLink to="/wedding-events" className="action-link mt-4">
          Explore wedding days
        </FilmLink>
      </div>
      {src && !failed && (
        <button
          type="button"
          aria-label={playing ? "Pause wedding film" : "Play wedding film"}
          className="control absolute right-6 top-6 bg-black/65"
          onClick={() =>
            playing ? video.current.pause() : video.current.play().catch(() => setFailed(true))
          }
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </section>
  );
}

function getGalleryImage(id) {
  return galleryImages.find((image) => image.id === id)?.src || outsourceService.image;
}

const frames = [
  {
    id: "location",

    number: "01",

    label: "On Location",

    category: "Behind the scenes",

    image: outsourceService.image,

    alt: "A camera operator setting up a tripod at a wedding venue",

    description:
      "Share your schedule and shot list. We follow your lead photographer or director from setup to handover.",

    quote: "Every beautiful frame begins behind the camera.",

    icon: Camera,
  },

  {
    id: "photography",

    number: "02",

    label: "Photography",

    category: "Still photography",

    image: getGalleryImage("bride-mirror"),

    alt: "A bride adjusting her jewellery in front of a mirror",

    description:
      "While your lead stays with the couple, a second photographer catches the guests and the reactions across the room.",

    quote: "Some moments deserve to stand still.",

    icon: Camera,
  },

  {
    id: "film",

    number: "03",

    label: "Film Crew",

    category: "Cinematography",

    image: getGalleryImage("ceremony-fire"),

    alt: "A wedding ceremony surrounded by family and flowers",

    description:
      "One camera follows the ceremony, another follows the family. We agree on angles, equipment and delivery with your team.",

    quote: "Every movement carries a memory.",

    icon: Clapperboard,
  },
];

function ViewfinderCorners() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-4 z-20 text-white/85 md:inset-6"
    >
      {/* TOP LEFT */}

      <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-white/80 md:h-7 md:w-7" />

      {/* TOP RIGHT */}

      <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-white/80 md:h-7 md:w-7" />

      {/* BOTTOM LEFT */}

      <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/80 md:h-7 md:w-7" />

      {/* BOTTOM RIGHT */}

      <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-white/80 md:h-7 md:w-7" />

      {/* CENTER CAMERA FOCUS */}

      <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <Plus size={20} strokeWidth={1} className="text-white/90" />

        <span className="absolute inset-0 rounded-full border border-white/25" />
      </div>
    </div>
  );
}

function PhotographyFilmSupport() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeFrame = frames[activeIndex];

  const ActiveIcon = activeFrame.icon;

  return (
    <section aria-labelledby="photography-film-heading" className="scene wrap">
      <div className="grid items-center gap-[3dvh] md:grid-cols-2 md:gap-12 xl:gap-20">
        <div className="relative min-w-0">
          {/* Decorative background paper */}

          <div
            aria-hidden="true"
            className="absolute inset-0 -rotate-[2deg] rounded-lg border border-primary/50 bg-accent"
          />

          {/* Main camera body */}

          <figure className="relative overflow-hidden rounded-lg bg-secondary p-3 text-foreground shadow-[0_25px_60px_-25px_rgba(0,0,0,0.4)] sm:p-4 md:p-5">
            <div className="mb-2 md:mb-4 flex items-center justify-between gap-3">
              {/* Brand */}

              <div className="flex items-center gap-2">
                <Camera size={15} strokeWidth={1.5} className="text-white/70" />

                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/75 md:text-[10px]">
                  Feelora
                </span>
              </div>

              {/* Camera mode */}

              <div className="flex items-center gap-2">
                <span className="h-[6px] w-[6px] rounded-full bg-primary motion-safe:animate-pulse" />

                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/75">
                  Viewfinder
                </span>
              </div>
            </div>

            <div className="group relative h-[clamp(6rem,calc(50dvh-15rem),24dvh)] md:h-[42dvh] w-full overflow-hidden rounded-[4px] bg-black">
              <img
                key={activeFrame.id}
                src={activeFrame.image}
                alt={activeFrame.alt}
                loading="lazy"
                draggable="false"
                className="absolute inset-0 h-full w-full select-none object-cover object-[50%_38%] transition-transform duration-1000 motion-safe:group-hover:scale-105 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
              />

              {/* Cinematic shading */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/30 via-transparent to-black/10"
              />

              {/* Camera focus markings */}

              <ViewfinderCorners />

              {/* Frame number */}

              <div className="pointer-events-none absolute bottom-7 left-7 z-20 font-mono text-[9px] uppercase tracking-[0.16em] text-white md:bottom-10 md:left-10 md:text-[10px]">
                FRAME {activeFrame.number}
              </div>
            </div>

            <figcaption className="compact-detail flex items-center justify-between gap-3 py-2 md:py-4 font-mono text-[9px] uppercase tracking-[0.15em] md:text-[10px]">
              <span className="text-white/80">{activeFrame.category}</span>

              <span className="text-white/60">{activeFrame.number} / 03</span>
            </figcaption>

            <div
              role="group"
              aria-label="Choose photography or film service"
              className="mt-1 grid grid-cols-3 gap-3 md:gap-4"
            >
              {frames.map((frame, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={frame.id}
                    type="button"
                    aria-label={frame.label}
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`
                      group
                      relative
                      h-[6dvh] md:h-[10dvh]
                      overflow-hidden
                      rounded-[3px]
                      outline-none
                      transition-all
                      duration-500
                      focus-visible:ring-2
                      focus-visible:ring-white

                      ${
                        isActive
                          ? `
                            opacity-100
                            ring-1
                            ring-primary
                            ring-offset-2
                            ring-offset-secondary
                          `
                          : `
                            opacity-50
                            hover:opacity-100
                          `
                      }
                    `}
                  >
                    <img
                      src={frame.image}
                      alt=""
                      loading="lazy"
                      draggable="false"
                      className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                    />

                    {/* Thumbnail overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                    {/* Thumbnail number */}

                    <span className="absolute bottom-1 left-1 bg-black/60 px-2 py-1 font-mono text-[8px] text-white md:text-[10px]">
                      {frame.number}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              aria-hidden="true"
              className="mt-3 hidden md:flex w-full items-center justify-between gap-1 overflow-hidden"
            >
              {Array.from({
                length: 24,
              }).map((_, index) => (
                <span
                  key={index}
                  className="h-[5px] min-w-0 flex-1 rounded-[1px] bg-primary/30 md:h-[7px]"
                />
              ))}
            </div>
          </figure>
        </div>

        <div className="flex min-w-0 flex-col items-start justify-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />

            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary md:text-[10px]">
              For Studios & Planners
            </span>
          </div>

          <h2 id="photography-film-heading" className="mt-3 headline">
            <FilmLink
              to="/services"
              hash={outsourceService.id}
              className="transition-colors duration-300 hover:text-primary"
            >
              Photography & Film <span className="font-heading italic text-primary">Support.</span>
            </FilmLink>
          </h2>

          <div aria-hidden="true" className="my-[2.5dvh] hidden md:flex items-center gap-3">
            <span className="h-px w-16 bg-primary/35" />

            <span className="h-[6px] w-[6px] rotate-45 bg-primary" />

            <span className="h-px w-7 bg-primary/35" />
          </div>

          <div aria-live="polite" aria-atomic="true" className="mt-4 w-full max-w-lg md:mt-0">
            <div
              key={activeFrame.id}
              className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500"
            >
              {/* Active service title */}

              <div className="flex items-center gap-3">
                <ActiveIcon size={22} strokeWidth={1.4} className="text-primary" />

                <h3 className="font-heading text-2xl italic leading-none text-primary md:text-4xl">
                  {activeFrame.label}
                </h3>
              </div>

              {/* Active description */}

              <p className="mt-2 text-[14px] font-normal leading-relaxed tracking-[0.01em] text-foreground/70 md:text-[15px] xl:text-[16px]">
                {activeFrame.description}
              </p>

              {/* Signature quote */}

              <div className="mt-5 hidden md:block border-l border-primary/40 pl-4">
                <p className="font-heading text-[clamp(1.4rem,2vw,1.9rem)] italic leading-[1.15] tracking-[-0.015em] text-primary">
                  “{activeFrame.quote}”
                </p>
              </div>
            </div>
          </div>

          <div className="mt-1 flex md:mt-5">
            {/* EXPLORE SERVICES */}

            <FilmLink to="/services" hash={outsourceService.id} className="action-link">
              Explore Services
            </FilmLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  return (
    <FilmLink to="/services" hash={service.id} className="group block">
      <div className="relative overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          focalPointX={0.5}
          focalPointY={0.38}
          className="block h-[clamp(5rem,calc(40dvh-9rem),19dvh)] w-full motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105 md:h-[48dvh]"
        />
        <span className="absolute left-3 top-3 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-widest text-primary">
          0{index + 1}
        </span>
      </div>
      <h3 className="mt-[1.6dvh] font-heading text-3xl leading-none transition-colors group-hover:text-primary lg:text-5xl">
        {service.label}
      </h3>
      <p className="mt-2 max-w-lg pr-10 text-sm sm:pr-0 leading-relaxed text-foreground/75 lg:text-base">
        {service.short}
      </p>
    </FilmLink>
  );
}

export default function ServicesPreview() {
  return (
    <>
      <WeddingBanner />
      <MusicPlayer />
      <section className="scene bg-card">
        <div className="wrap">
          <div className="mb-[3dvh] flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="eyebrow">01 — Studio</p>
              <h2 className="headline mt-2">
                Our <em className="text-primary">services.</em>
              </h2>
            </div>
            <FilmLink to="/services" className="action-link">
              All services
            </FilmLink>
          </div>
          <div className="grid gap-[3dvh] md:grid-cols-2 md:gap-[3vw]">
            {studioServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>
      <PhotographyFilmSupport />
    </>
  );
}
