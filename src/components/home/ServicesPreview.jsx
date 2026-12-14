import { useRef, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";

import { Image } from "@/components/ui/image";

import MusicPlayer from "@/components/home/MusicPlayer";

import FilmLink from "@/components/site/FilmLink";

import useReducedMotion from "@/lib/useReducedMotion";

import { siteConfig } from "@/lib/siteConfig";

import {
  studioServices,
  outsourceService,
  wedding,
} from "@/lib/servicesData";

// ============================================
// CINEMATIC WEDDING VIDEO BANNER
// ============================================

function WeddingBanner() {
  const video = useRef(null);

  const reduced = useReducedMotion();

  const [playing, setPlaying] = useState(false);

  const [failed, setFailed] = useState(false);

  // Studio contact information
  const { phone, email } = siteConfig.contact;

  const address = siteConfig.studio.address;

  // Wedding enquiry
  const enquiry = {
    service: wedding.id,
    intent: "quote",
  };

  // Contact overlay information
  const contacts = [
    [
      "Phone",
      phone,
      phone && "tel:" + phone.replace(/[^+0-9]/g, ""),
      "Request a call",
    ],
    [
      "The Studio",
      address,
      null,
      "Ask for directions",
    ],
    [
      "Email",
      email,
      email && "mailto:" + email,
      "Send an enquiry",
    ],
  ];

  return (
    <section
      aria-label="Wedding Events"
      className="
        relative
        isolate
        mx-auto
        flex
        min-h-[560px]
        w-[98%]
        max-w-[1920px]
        flex-col
        overflow-hidden
        rounded-[20px]
        bg-black
        p-3
        text-white
        md:aspect-video
        md:min-h-[480px]
        md:p-5
      "
    >
      {/* =====================================
          FALLBACK WEDDING PHOTOGRAPH
      ===================================== */}

      <img
        src={wedding.image}
        alt=""
        className="
          absolute
          inset-0
          -z-20
          h-full
          w-full
          object-cover
        "
      />

      {/* =====================================
          AUTOPLAY BACKGROUND VIDEO
      ===================================== */}

      {import.meta.env.VITE_WEDDING_VIDEO && !failed && (
        <video
          ref={video}
          src={import.meta.env.VITE_WEDDING_VIDEO}
          poster={wedding.image}
          muted
          loop
          playsInline
          autoPlay={!reduced}
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          className="
            absolute
            inset-0
            -z-10
            h-full
            w-full
            object-cover
          "
        />
      )}

      {/* =====================================
          CINEMATIC DARK OVERLAY
      ===================================== */}

      <div
        className="
          absolute
          inset-0
          -z-[1]
          bg-gradient-to-t
          from-black/80
          via-black/10
          to-black/30
        "
      />

      {/* =====================================
          VIDEO PLAY AND PAUSE BUTTON
      ===================================== */}

      {import.meta.env.VITE_WEDDING_VIDEO && !failed && (
        <button
          type="button"
          aria-label={
            playing ? "Pause film" : "Play film"
          }
          onClick={() =>
            playing
              ? video.current.pause()
              : video.current
                  .play()
                  .catch(() => setPlaying(false))
          }
          className="
            absolute
            right-4
            top-4
            rounded-full
            bg-black/50
            p-3
            hover:bg-black/70
          "
        >
          {playing ? (
            <Pause size={18} />
          ) : (
            <Play size={18} />
          )}
        </button>
      )}

      {/* =====================================
          CENTER FEELORA BRANDING
      ===================================== */}

      <FilmLink
        to="/wedding-events"
        className="
          mx-auto
          mt-16
          text-center
          drop-shadow-lg
          md:mt-[8%]
        "
      >
        {/* Company name */}
        <span
          className="
            block
            font-heading
            text-6xl
            italic
            md:text-8xl
          "
        >
          {siteConfig.wordmark}
        </span>

        {/* Wedding events link */}
        <span
          className="
            mt-2
            block
            font-mono
            text-xs
            uppercase
            tracking-[0.25em]
          "
        >
          Wedding Events ↗
        </span>
      </FilmLink>

      {/* =====================================
          CENTERED ENQUIRE NOW BUTTON
      ===================================== */}

      <FilmLink
        to="/contact"
        search={enquiry}
        className="
          mx-auto
          mb-6
          mt-auto
          inline-flex
          items-center
          gap-2
          rounded-full
          bg-white
          px-6
          py-3
          text-sm
          text-black
          hover:bg-stone-200
          md:mb-10
        "
      >
        Enquire Now

        <ArrowRight size={16} />
      </FilmLink>

      {/* =====================================
          GLASS CONTACT INFORMATION BAR
      ===================================== */}

      <dl
        className="
          grid
          gap-4
          rounded-2xl
          border
          border-white/10
          bg-black/55
          px-5
          py-5
          text-center
          text-sm
          backdrop-blur-md
          md:grid-cols-[1fr_1.5fr_1fr]
          md:items-center
        "
      >
        {contacts.map(
          ([label, value, href, fallback]) => (
            <div
              key={label}
              className="min-w-0"
            >
              {/* Contact heading */}
              <dt
                className="
                  mb-1
                  text-xs
                  text-white/70
                "
              >
                {label}
              </dt>

              {/* Contact value */}
              <dd
                className="
                  font-medium
                  [overflow-wrap:anywhere]
                "
              >
                {href ? (
                  <a href={href}>
                    {value}
                  </a>
                ) : (
                  value || (
                    <FilmLink
                      to="/contact"
                      search={enquiry}
                    >
                      {fallback}
                    </FilmLink>
                  )
                )}
              </dd>
            </div>
          )
        )}
      </dl>
    </section>
  );
}

// ============================================
// MAIN SERVICES PREVIEW
// ============================================

export default function ServicesPreview() {
  return (
    <div className="py-8 md:py-14">

      {/* =====================================
          WEDDING VIDEO SECTION
      ===================================== */}

      <WeddingBanner />

      {/* =====================================
          CASSETTE MUSIC PLAYER
      ===================================== */}

      <MusicPlayer />

      {/* =====================================
          OUR SERVICES
      ===================================== */}

      <section
        className="
          mx-auto
          mt-14
          max-w-[1440px]
          px-5
          md:px-10
          lg:px-16
        "
      >
        <h2
          className="
            mb-8
            font-heading
            text-4xl
          "
        >
          Our Services
        </h2>

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
          "
        >
          {studioServices.map((service) => (
            <FilmLink
              key={service.id}
              to="/services"
              hash={service.id}
            >
              <Image
                src={service.image}
                alt={service.imageAlt}
                focalPointX={0.5}
                focalPointY={0.35}
                className="
                  block
                  aspect-[4/3]
                  w-full
                "
              />

              <h3
                className="
                  my-3
                  flex
                  items-center
                  gap-2
                  font-heading
                  text-3xl
                "
              >
                {service.label}

                <ArrowUpRight size={22} />
              </h3>

              <p>{service.short}</p>
            </FilmLink>
          ))}
        </div>

        {/* Outsource services */}
        <FilmLink
          to="/services"
          hash={outsourceService.id}
          className="
            mt-8
            block
            border-t
            border-border
            pt-6
            font-heading
            text-3xl
          "
        >
          {outsourceService.label} ↗
        </FilmLink>
      </section>
    </div>
  );
}