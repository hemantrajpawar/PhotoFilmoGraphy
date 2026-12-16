import { useRef, useState } from "react";

import {
  Pause,
  Play,
  Plus,
  Camera,
  Clapperboard,
} from "lucide-react";

import { Image } from "@/components/ui/image";

import MusicPlayer from "@/components/home/MusicPlayer";

import FilmLink from "@/components/site/FilmLink";

import useReducedMotion from "@/lib/useReducedMotion";

import { siteConfig } from "@/lib/siteConfig";

import { galleryImages } from "@/lib/galleryData";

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

  // ==========================================
  // STUDIO CONTACT INFORMATION
  // ==========================================

  const { phone, email } = siteConfig.contact;

  const address = siteConfig.studio.address;

  // ==========================================
  // WEDDING ENQUIRY
  // ==========================================

  const enquiry = {
    service: wedding.id,
    intent: "quote",
  };

  // ==========================================
  // CONTACT OVERLAY INFORMATION
  // ==========================================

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

      {!failed && (
        <video
          ref={video}
          src={
            import.meta.env.VITE_WEDDING_VIDEO ||
            "/videos/wedding.mp4"
          }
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

      {!failed && (
        <button
          type="button"
          aria-label={
            playing ? "Pause film" : "Play film"
          }
          onClick={() => {
            if (!video.current) return;

            if (playing) {
              video.current.pause();
            } else {
              video.current
                .play()
                .catch(() => setPlaying(false));
            }
          }}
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
            border
            border-white/20
            bg-black/40
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:scale-105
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
          group
          mx-auto
          mt-16
          text-center
          drop-shadow-lg
          md:mt-[8%]
        "
      >
        {/* COMPANY NAME */}

        <span
          className="
            block
            font-heading
            text-6xl
            italic
            transition-transform
            duration-700
            group-hover:scale-105
            md:text-8xl
          "
        >
          {siteConfig.wordmark}
        </span>

        {/* WEDDING EVENTS */}

        <span
          className="
            mt-2
            inline-block
            font-mono
            text-xs
            uppercase
            tracking-[0.25em]
            transition-opacity
            duration-300
            group-hover:opacity-75
          "
        >
          Wedding Events
        </span>
      </FilmLink>

      {/* =====================================
          CENTERED ENQUIRE NOW BUTTON
      ===================================== */}

      <FilmLink
        to="whatsapp"
        search={enquiry}
        className="
          mx-auto
          mb-6
          mt-auto
          inline-flex
          items-center
          justify-center
          rounded-full
          bg-white
          px-7
          py-3
          text-sm
          font-medium
          text-black
          transition-all
          duration-300
          hover:scale-105
          hover:bg-stone-200
          md:mb-10
        "
      >
        Enquire Now
      </FilmLink>

      {/* =====================================
          GLASS CONTACT INFORMATION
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
              <dt
                className="
                  mb-1
                  text-xs
                  text-white/70
                "
              >
                {label}
              </dt>

              <dd
                className="
                  font-medium
                  [overflow-wrap:anywhere]
                "
              >
                {href ? (
                  <a
                    href={href}
                    className="
                      transition-opacity
                      hover:opacity-70
                    "
                  >
                    {value}
                  </a>
                ) : (
                  value || (
                    <FilmLink
                      to="whatsapp"
                      search={enquiry}
                      className="
                        transition-opacity
                        hover:opacity-70
                      "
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
// GET EXISTING GALLERY IMAGES
// ============================================

function getGalleryImage(id) {
  return (
    galleryImages.find(
      (image) => image.id === id
    )?.src || outsourceService.image
  );
}

// ============================================
// PHOTOGRAPHY AND FILM COLLECTION
// ============================================

const frames = [
  {
    id: "location",

    number: "01",

    label: "On Location",

    category: "Behind the scenes",

    image: outsourceService.image,

    alt: "A camera operator setting up a tripod at a wedding venue",

    description:
      "Bring us your schedule and shot list. We work alongside your lead photographer or director, following your creative brief from the first setup to the final handover.",

    quote:
      "Every beautiful frame begins behind the camera.",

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
      "While your lead photographer stays with the couple, a second photographer can capture the preparations, the guests and the little reactions happening across the room.",

    quote:
      "Some moments deserve to stand still.",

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
      "Keep one camera on the ceremony while a second follows the family. We coordinate camera angles, equipment and delivery formats with your team before the shoot.",

    quote:
      "Every movement carries a memory.",

    icon: Clapperboard,
  },
];

// ============================================
// CAMERA VIEWFINDER CORNERS
// ============================================

function ViewfinderCorners() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-4
        z-20
        text-white/85
        md:inset-6
      "
    >
      {/* TOP LEFT */}

      <span
        className="
          absolute
          left-0
          top-0
          h-5
          w-5
          border-l
          border-t
          border-white/80
          md:h-7
          md:w-7
        "
      />

      {/* TOP RIGHT */}

      <span
        className="
          absolute
          right-0
          top-0
          h-5
          w-5
          border-r
          border-t
          border-white/80
          md:h-7
          md:w-7
        "
      />

      {/* BOTTOM LEFT */}

      <span
        className="
          absolute
          bottom-0
          left-0
          h-5
          w-5
          border-b
          border-l
          border-white/80
          md:h-7
          md:w-7
        "
      />

      {/* BOTTOM RIGHT */}

      <span
        className="
          absolute
          bottom-0
          right-0
          h-5
          w-5
          border-b
          border-r
          border-white/80
          md:h-7
          md:w-7
        "
      />

      {/* CENTER CAMERA FOCUS */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          flex
          h-12
          w-12
          -translate-x-1/2
          -translate-y-1/2
          items-center
          justify-center
        "
      >
        <Plus
          size={20}
          strokeWidth={1}
          className="text-white/90"
        />

        <span
          className="
            absolute
            inset-0
            rounded-full
            border
            border-white/25
          "
        />
      </div>
    </div>
  );
}

// ============================================
// PHOTOGRAPHY AND FILM SUPPORT SECTION
// ============================================

function PhotographyFilmSupport() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const activeFrame = frames[activeIndex];

  const ActiveIcon = activeFrame.icon;

  return (
    <section
      aria-labelledby="photography-film-heading"
      className="
        relative
        mt-16
        border-y
        border-border
        py-12
        md:mt-20
        md:py-16
        lg:mt-24
        lg:py-20
      "
    >
      <div
        className="
          grid
          items-center
          gap-10
          lg:grid-cols-2
          lg:gap-14
          xl:gap-20
        "
      >
        {/* ===================================
            LEFT SIDE — CAMERA VIEWFINDER
        =================================== */}

        <div className="relative min-w-0">
          {/* Decorative background paper */}

          <div
            aria-hidden="true"
            className="
              absolute
              inset-0
              -rotate-[2deg]
              rounded-lg
              border
              border-black/10
              bg-[#e8e2d9]
            "
          />

          {/* Main camera body */}

          <figure
            className="
              relative
              overflow-hidden
              rounded-lg
              bg-[#171514]
              p-3
              text-[#fff8ed]
              shadow-[0_25px_60px_-25px_rgba(0,0,0,0.4)]
              sm:p-4
              md:p-5
            "
          >
            {/* =================================
                CAMERA TOP INFORMATION
            ================================= */}

            <div
              className="
                mb-4
                flex
                items-center
                justify-between
                gap-3
              "
            >
              {/* Brand */}

              <div
                className="
                  flex
                  items-center
                  gap-2
                "
              >
                <Camera
                  size={15}
                  strokeWidth={1.5}
                  className="text-white/70"
                />

                <span
                  className="
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.24em]
                    text-white/75
                    md:text-[10px]
                  "
                >
                  Feelora
                </span>
              </div>

              {/* Camera mode */}

              <div
                className="
                  flex
                  items-center
                  gap-2
                "
              >
                <span
                  className="
                    h-[6px]
                    w-[6px]
                    rounded-full
                    bg-[#db5656]
                    motion-safe:animate-pulse
                  "
                />

                <span
                  className="
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.2em]
                    text-white/75
                  "
                >
                  Viewfinder
                </span>
              </div>
            </div>

            {/* =================================
                MAIN ACTIVE PHOTOGRAPH
            ================================= */}

            <div
              className="
                group
                relative
                aspect-[3/2]
                w-full
                overflow-hidden
                rounded-[4px]
                bg-black
              "
            >
              <img
                key={activeFrame.id}
                src={activeFrame.image}
                alt={activeFrame.alt}
                loading="lazy"
                draggable="false"
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  select-none
                  object-cover
                  object-[50%_38%]
                  transition-transform
                  duration-1000
                  motion-safe:group-hover:scale-105
                  motion-safe:animate-in
                  motion-safe:fade-in
                  motion-safe:duration-700
                "
              />

              {/* Cinematic shading */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  z-10
                  bg-gradient-to-t
                  from-black/30
                  via-transparent
                  to-black/10
                "
              />

              {/* Camera focus markings */}

              <ViewfinderCorners />

              {/* Frame number */}

              <div
                className="
                  pointer-events-none
                  absolute
                  bottom-7
                  left-7
                  z-20
                  font-mono
                  text-[9px]
                  uppercase
                  tracking-[0.16em]
                  text-white
                  md:bottom-10
                  md:left-10
                  md:text-[10px]
                "
              >
                FRAME {activeFrame.number}
              </div>
            </div>

            {/* =================================
                CAMERA DISPLAY INFORMATION
            ================================= */}

            <figcaption
              className="
                flex
                items-center
                justify-between
                gap-3
                py-4
                font-mono
                text-[9px]
                uppercase
                tracking-[0.15em]
                md:text-[10px]
              "
            >
              <span className="text-white/80">
                {activeFrame.category}
              </span>

              <span className="text-white/60">
                {activeFrame.number} / 03
              </span>
            </figcaption>

            {/* =================================
                INTERACTIVE CONTACT SHEET
            ================================= */}

            <div
              role="group"
              aria-label="Choose photography or film service"
              className="
                grid
                grid-cols-3
                gap-3
                md:gap-4
              "
            >
              {frames.map((frame, index) => {
                const isActive =
                  activeIndex === index;

                return (
                  <button
                    key={frame.id}
                    type="button"
                    aria-label={frame.label}
                    aria-pressed={isActive}
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    className={`
                      group
                      relative
                      aspect-[2/1]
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
                            ring-[#f2dec0]
                            ring-offset-2
                            ring-offset-[#171514]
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
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        motion-safe:group-hover:scale-110
                      "
                    />

                    {/* Thumbnail overlay */}

                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/50
                        to-transparent
                      "
                    />

                    {/* Thumbnail number */}

                    <span
                      className="
                        absolute
                        bottom-1
                        left-1
                        bg-black/60
                        px-2
                        py-1
                        font-mono
                        text-[8px]
                        text-white
                        md:text-[10px]
                      "
                    >
                      {frame.number}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* =================================
                FILM PERFORATION DETAIL
            ================================= */}

            <div
              aria-hidden="true"
              className="
                mt-5
                flex
                w-full
                items-center
                justify-between
                gap-1
                overflow-hidden
              "
            >
              {Array.from({
                length: 24,
              }).map((_, index) => (
                <span
                  key={index}
                  className="
                    h-[5px]
                    min-w-0
                    flex-1
                    rounded-[1px]
                    bg-white/20
                    md:h-[7px]
                  "
                />
              ))}
            </div>
          </figure>
        </div>

        {/* ===================================
            RIGHT SIDE — EDITORIAL CONTENT
        =================================== */}

        <div
          className="
            flex
            min-w-0
            flex-col
            items-start
            justify-center
          "
        >
          {/* =================================
              SMALL EDITORIAL LABEL
          ================================= */}

          <div
            className="
              flex
              items-center
              gap-3
            "
          >
            <span
              className="
                h-px
                w-10
                bg-[#842e3b]
              "
            />

            <span
              className="
                font-mono
                text-[9px]
                uppercase
                tracking-[0.24em]
                text-[#842e3b]
                md:text-[10px]
              "
            >
              For Studios & Planners
            </span>
          </div>

          {/* =================================
              MAIN HEADING
          ================================= */}

          <h2
            id="photography-film-heading"
            className="
              mt-5
              font-heading
              text-[clamp(2.7rem,5vw,5.2rem)]
              font-normal
              leading-[1.02]
              tracking-[-0.035em]
              text-[#171717]
            "
          >
            <FilmLink
              to="/services"
              hash={outsourceService.id}
              className="
                transition-colors
                duration-300
                hover:text-[#842e3b]
              "
            >
              Photography & Film

              <br />

              <span
                className="
                  font-heading
                  italic
                  text-[#842e3b]
                "
              >
                Support.
              </span>
            </FilmLink>
          </h2>

          {/* =================================
              DECORATIVE DIVIDER
          ================================= */}

          <div
            aria-hidden="true"
            className="
              my-6
              flex
              items-center
              gap-3
              md:my-8
            "
          >
            <span
              className="
                h-px
                w-16
                bg-black/20
              "
            />

            <span
              className="
                h-[6px]
                w-[6px]
                rotate-45
                bg-[#842e3b]
              "
            />

            <span
              className="
                h-px
                w-7
                bg-black/20
              "
            />
          </div>

          {/* =================================
              DYNAMIC SERVICE DESCRIPTION
          ================================= */}

          <div
            aria-live="polite"
            aria-atomic="true"
            className="
              w-full
              max-w-lg
              lg:min-h-[220px]
            "
          >
            <div
              key={activeFrame.id}
              className="
                motion-safe:animate-in
                motion-safe:fade-in
                motion-safe:slide-in-from-bottom-3
                motion-safe:duration-500
              "
            >
              {/* Active service title */}

              <div
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <ActiveIcon
                  size={22}
                  strokeWidth={1.4}
                  className="text-[#842e3b]"
                />

                <h3
                  className="
                    font-heading
                    text-3xl
                    italic
                    leading-none
                    text-[#842e3b]
                    md:text-4xl
                  "
                >
                  {activeFrame.label}
                </h3>
              </div>

              {/* Active description */}

              <p
                className="
                  mt-4
                  text-[14px]
                  font-normal
                  leading-[1.85]
                  tracking-[0.01em]
                  text-[#171717]/70
                  md:text-[15px]
                  xl:text-[16px]
                "
              >
                {activeFrame.description}
              </p>

              {/* Signature quote */}

              <div
                className="
                  mt-6
                  border-l
                  border-[#842e3b]/40
                  pl-4
                "
              >
                <p
                  className="
                    font-heading
                    text-[clamp(1.4rem,2vw,1.9rem)]
                    italic
                    leading-[1.15]
                    tracking-[-0.015em]
                    text-[#842e3b]
                  "
                >
                  “{activeFrame.quote}”
                </p>
              </div>
            </div>
          </div>

          {/* =================================
              ACTION BUTTONS
          ================================= */}

          <div
            className="
              mt-8
              flex
              flex-wrap
              items-center
              gap-6
              md:gap-8
            "
          >
            {/* EXPLORE SERVICES */}

            <FilmLink
              to="/services"
              hash={outsourceService.id}
              className="
                relative
                inline-block
                border-b
                border-foreground/50
                py-3
                font-mono
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-foreground
                transition-colors
                duration-300
                hover:border-[#842e3b]
                hover:text-[#842e3b]
                md:text-[11px]
              "
            >
              Explore Services
            </FilmLink>

            {/* WHATSAPP ENQUIRY */}

            <FilmLink
              to="whatsapp"
              search={{
                service: outsourceService.id,
                intent: "quote",
              }}
              className="
                inline-flex
                items-center
                justify-center
                bg-[#171717]
                px-6
                py-4
                font-mono
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-white
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-[#842e3b]
                hover:shadow-lg
                md:text-[11px]
              "
            >
              Request a Quote
            </FilmLink>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// INDIVIDUAL STUDIO SERVICE CARD
// ============================================

function ServiceCard({ service, index }) {
  return (
    <FilmLink
      to="/services"
      hash={service.id}
      className="
        group
        block
        min-w-0
      "
    >
      {/* =====================================
          SERVICE IMAGE
      ===================================== */}

      <div
        className="
          relative
          overflow-hidden
          rounded-[4px]
          bg-muted
        "
      >
        <div
          className="
            transition-transform
            duration-1000
            motion-safe:group-hover:scale-105
          "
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
        </div>

        {/* Subtle image shading */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-black/20
            via-transparent
            to-transparent
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        />

        {/* Photograph number */}

        <div
          className="
            absolute
            left-4
            top-4
            rounded-full
            border
            border-white/20
            bg-black/35
            px-4
            py-2
            font-mono
            text-[9px]
            uppercase
            tracking-[0.2em]
            text-white
            backdrop-blur-md
            md:left-5
            md:top-5
          "
        >
          Frame {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      {/* =====================================
          SERVICE TEXT
      ===================================== */}

      <div
        className="
          mt-5
          md:mt-6
        "
      >
        <h3
          className="
            font-heading
            text-[clamp(2rem,3.5vw,3.5rem)]
            font-normal
            leading-none
            tracking-[-0.025em]
            text-[#171717]
            transition-colors
            duration-300
            group-hover:text-[#842e3b]
          "
        >
          {service.label}
        </h3>

        {/* Decorative line */}

        <div
          className="
            mt-4
            h-px
            w-10
            bg-[#842e3b]/60
            transition-all
            duration-500
            group-hover:w-20
          "
        />

        <p
          className="
            mt-4
            max-w-lg
            text-[14px]
            leading-[1.8]
            text-foreground/70
            md:text-[15px]
          "
        >
          {service.short}
        </p>
      </div>
    </FilmLink>
  );
}

// ============================================
// MAIN SERVICES PREVIEW
// ============================================

export default function ServicesPreview() {
  return (
    <div
      className="
        py-8
        md:py-14
      "
    >
      {/* =====================================
          WEDDING VIDEO SECTION
      ===================================== */}

      <WeddingBanner />

      {/* =====================================
          CINEMATIC VIDEO CAROUSEL
      ===================================== */}

      <MusicPlayer />

      {/* =====================================
          OUR SERVICES
      ===================================== */}

      <section
        className="
          mx-auto
          mt-16
          max-w-[1600px]
          px-5
          md:mt-20
          md:px-10
          lg:mt-24
          lg:px-16
        "
      >
        {/* ===================================
            SERVICES HEADER
        =================================== */}

        <div
          className="
            mb-10
            flex
            flex-wrap
            items-end
            justify-between
            gap-6
            border-b
            border-border
            pb-6
            md:mb-14
            md:pb-8
          "
        >
          <div>
            {/* Editorial label */}

            <div
              className="
                mb-4
                flex
                items-center
                gap-3
              "
            >
              <span
                className="
                  h-px
                  w-9
                  bg-[#842e3b]
                "
              />

              <span
                className="
                  font-mono
                  text-[9px]
                  uppercase
                  tracking-[0.28em]
                  text-[#842e3b]
                  md:text-[10px]
                "
              >
                What we do
              </span>
            </div>

            {/* Main title */}

            <h2
              className="
                font-heading
                text-[clamp(2.8rem,5vw,5.5rem)]
                font-normal
                leading-[1.03]
                tracking-[-0.035em]
                text-[#171717]
              "
            >
              Our{" "}

              <span
                className="
                  font-heading
                  italic
                  text-[#842e3b]
                "
              >
                Services.
              </span>
            </h2>
          </div>

          {/* All services link */}

          <FilmLink
            to="/services"
            className="
              inline-block
              border-b
              border-foreground/40
              pb-2
              font-mono
              text-[10px]
              uppercase
              tracking-[0.2em]
              transition-colors
              duration-300
              hover:border-[#842e3b]
              hover:text-[#842e3b]
            "
          >
            View All Services
          </FilmLink>
        </div>

        {/* ===================================
            PRE-WEDDING AND BABY SHOWER
        =================================== */}

        <div
          className="
            grid
            grid-cols-1
            gap-12
            md:grid-cols-2
            md:gap-8
            lg:gap-12
          "
        >
          {studioServices.map(
            (service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            )
          )}
        </div>

        {/* ===================================
            PHOTOGRAPHY AND FILM SUPPORT
        =================================== */}

        <PhotographyFilmSupport />
      </section>
    </div>
  );
}