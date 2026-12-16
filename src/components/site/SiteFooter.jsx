import {
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";

import FilmLink from "@/components/site/FilmLink";

import FooterPhotoMotion from "@/components/site/FooterPhotoMotion";

import {
  configuredChannels,
  siteConfig,
} from "@/lib/siteConfig";

import {
  outsourceService,
  studioServices,
} from "@/lib/servicesData";

// ============================================
// FOOTER BACKGROUND COLOUR
// ============================================

const FOOTER_BLACK = "#080808";

// ============================================
// TORN PAPER EDGE
// ============================================

function TornPaperEdge() {
  const tornPath = `
    M0 72
    L8 67 L15 69 L22 61
    L29 58 L35 49 L42 47
    L48 40 L55 39 L63 32
    L70 35 L78 29 L87 34
    L95 31 L104 36 L115 37
    L124 42 L132 39 L143 45
    L153 48 L162 44 L172 49
    L181 47 L190 52 L202 55
    L211 52 L220 57 L230 54
    L240 59 L248 57 L258 62
    L267 59 L278 65 L286 62
    L297 67 L307 64 L315 69
    L326 68 L336 73 L348 70
    L359 72 L368 69 L378 72
    L389 66 L398 68 L410 62
    L419 60 L430 54 L439 57
    L449 51 L460 55 L470 52
    L480 57 L490 56 L500 61
    L512 59 L522 64 L533 62
    L542 69 L553 66 L562 71
    L574 74 L583 71 L594 78
    L603 75 L615 80 L626 82
    L636 79 L647 84 L658 80
    L669 76 L680 78 L689 72
    L701 70 L710 64 L720 66
    L730 60 L740 62 L750 57
    L761 53 L770 55 L781 49
    L791 46 L802 49 L813 43
    L824 39 L835 42 L846 38
    L857 43 L866 40 L878 46
    L889 44 L900 49 L910 46
    L921 52 L932 49 L942 55
    L953 53 L964 59 L974 56
    L985 62 L997 60 L1008 64
    L1018 61 L1028 66 L1039 64
    L1050 68 L1060 64 L1072 66
    L1083 61 L1094 62 L1105 56
    L1116 53 L1127 48 L1138 51
    L1148 45 L1158 42 L1168 44
    L1180 38 L1190 35 L1200 31
    L1210 34 L1220 29 L1230 33
    L1240 32 L1250 37 L1260 35
    L1270 42 L1280 40 L1291 45
    L1301 43 L1312 49 L1322 47
    L1333 53 L1344 51 L1355 58
    L1365 55 L1376 62 L1388 59
    L1398 67 L1408 65 L1418 73
    L1428 70 L1440 78
    L1440 120
    L0 120
    Z
  `;

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        relative
        -mb-px
        h-[65px]
        w-full
        select-none
        overflow-hidden
        md:h-[95px]
        lg:h-[125px]
      "
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="
          absolute
          inset-0
          h-full
          w-full
        "
      >
        <defs>
          {/* PAPER SHADOW */}

          <filter
            id="footerPaperShadow"
            x="-10%"
            y="-50%"
            width="120%"
            height="200%"
          >
            <feDropShadow
              dx="0"
              dy="-3"
              stdDeviation="3"
              floodColor="#000000"
              floodOpacity="0.18"
            />
          </filter>

          {/* NATURAL PAPER TEXTURE */}

          <filter
            id="footerPaperTexture"
            x="-5%"
            y="-20%"
            width="110%"
            height="140%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.35"
              numOctaves="3"
              seed="8"
              result="noise"
            />

            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {/* GREY PAPER BACKING */}

        <path
          d={tornPath}
          fill="#d1d1d1"
          transform="translate(0,-9)"
          filter="url(#footerPaperShadow)"
        />

        {/* WHITE TORN PAPER */}

        <path
          d={tornPath}
          fill="#ffffff"
          transform="translate(0,-6)"
          filter="url(#footerPaperTexture)"
        />

        {/* BLACK TORN PAPER */}

        <path
          d={tornPath}
          fill={FOOTER_BLACK}
        />

        {/* SEAMLESS FOOTER CONNECTION */}

        <rect
          x="0"
          y="95"
          width="1440"
          height="25"
          fill={FOOTER_BLACK}
        />
      </svg>
    </div>
  );
}

// ============================================
// CINEMATIC FOOTER ILLUSTRATION
// ============================================

function CinemaIllustration() {
  return (
    <div
      aria-hidden="true"
      className="
        relative
        mt-8
        flex
        w-full
        items-end
        justify-start
        md:mt-10
        lg:mt-12
      "
    >
      {/* =====================================
          FILM REEL AND CLAPPERBOARD
      ===================================== */}

      <img
        src="/images/footer-cinema.png"
        alt=""
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="
          block
          h-auto
          w-full
          max-w-[165px]
          select-none
          object-contain
          object-left-bottom

          opacity-75
          invert
          mix-blend-screen

          transition-all
          duration-700
          ease-out

          hover:opacity-100

          motion-safe:hover:-translate-y-2
          motion-safe:hover:rotate-[-4deg]
          motion-safe:hover:scale-105

          motion-reduce:transition-none

          sm:max-w-[180px]
          md:max-w-[200px]
          lg:max-w-[230px]
          xl:max-w-[250px]
          2xl:max-w-[280px]
        "
      />
    </div>
  );
}

// ============================================
// EXPLORE NAVIGATION LINKS
// ============================================

const exploreLinks = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About Us",
    to: "/about",
  },
  {
    label: "Wedding Events",
    to: "/wedding-events",
  },
  {
    label: "Our Gallery",
    to: "/gallery",
  },
  {
    label: "Testimonials",
    to: "/testimonials",
  },
  {
    label: "WhatsApp",
    to: "whatsapp",
  },
];

// ============================================
// COMMON FOOTER STYLING
// ============================================

const footerLinkStyle = `
  group
  relative
  inline-flex
  items-center
  gap-2
  text-[14px]
  font-normal
  leading-relaxed
  text-white/75
  transition-all
  duration-300
  hover:text-white
  hover:translate-x-1
  motion-reduce:transition-none
  motion-reduce:hover:translate-x-0
  md:text-[15px]
  xl:text-[16px]
`;

const footerHeadingStyle = `
  mb-6
  font-mono
  text-[10px]
  font-medium
  uppercase
  tracking-[0.25em]
  text-white
  md:mb-8
  md:text-[11px]
`;

// ============================================
// MAIN SITE FOOTER
// ============================================

export default function SiteFooter() {
  const channels = configuredChannels();

  // ==========================================
  // REMOVE WEDDING FROM GENERAL SERVICES
  // ==========================================

  const remainingServices = studioServices.filter(
    (service) =>
      service.id !== "wedding-events"
  );

  // ==========================================
  // SCROLL TO TOP
  // ==========================================

  const scrollToTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduced ? "instant" : "smooth",
    });
  };

  return (
    <footer
      className="
        relative
        isolate
        w-full
        overflow-hidden
        bg-[#f7f4ef]
      "
    >
      {/* =====================================
          SCROLLING PHOTOGRAPHY STRIP
      ===================================== */}

      <FooterPhotoMotion />

      {/* =====================================
          PHOTOGRAPHY STRIP VISIBLE SPACE
      ===================================== */}

      <div
        aria-hidden="true"
        className="
          relative
          h-[72px]
          w-full
          md:h-[95px]
          lg:h-[120px]
        "
      />

      {/* =====================================
          TORN PAPER EDGE
      ===================================== */}

      <div className="relative z-10">
        <TornPaperEdge />
      </div>

      {/* =====================================
          BLACK FOOTER BACKGROUND
      ===================================== */}

      <div
        className="
          relative
          z-10
          -mt-px
          text-white
        "
        style={{
          backgroundColor: FOOTER_BLACK,
        }}
      >
        <div
          className="
            mx-auto
            max-w-[1920px]
            px-6
            pb-8
            pt-12
            sm:px-10
            md:px-12
            md:pb-10
            md:pt-16
            lg:px-16
            xl:px-24
            2xl:px-28
          "
        >
          {/* ===================================
              MAIN FOOTER GRID
          =================================== */}

          <div
            className="
              grid
              grid-cols-2
              items-start
              gap-x-6
              gap-y-12
              md:grid-cols-12
              md:gap-x-6
              md:gap-y-14
              lg:gap-x-10
              xl:gap-x-12
            "
          >
            {/* =================================
                COMPANY BRANDING
            ================================= */}

            <div
              className="
                col-span-2
                min-w-0
                md:col-span-5
              "
            >
              {/* COMPANY NAME */}

              <FilmLink
                to="/"
                aria-label="Feelora Films and Photography home"
                className="
                  group
                  inline-flex
                  flex-col
                  items-start
                "
              >
                <span
                  className="
                    font-heading
                    text-[clamp(4rem,7vw,8rem)]
                    font-normal
                    leading-[0.95]
                    tracking-[-0.045em]
                    text-white
                    transition-opacity
                    duration-500
                    group-hover:opacity-80
                  "
                >
                  Feelora
                </span>

                <span
                  className="
                    mt-5
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.32em]
                    text-white/70
                    md:text-[10px]
                  "
                >
                  Films and Photography
                </span>
              </FilmLink>

              {/* STUDIO DESCRIPTION */}

              <p
                className="
                  mt-8
                  max-w-[390px]
                  text-[14px]
                  font-normal
                  leading-[1.85]
                  text-white/65
                  md:text-[15px]
                  xl:text-[16px]
                "
              >
                {siteConfig.studio.description}
              </p>

              {/* ENQUIRY BUTTON */}

              <FilmLink
                to="whatsapp"
                search={{
                  intent: "quote",
                }}
                className="
                  group
                  mt-8
                  inline-flex
                  items-center
                  justify-center
                  gap-4
                  border
                  border-white/40
                  px-7
                  py-4
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.22em]
                  text-white
                  transition-all
                  duration-500
                  hover:border-white
                  hover:bg-white
                  hover:text-black
                "
              >
                Enquire Now
              </FilmLink>
            </div>

            {/* =================================
                EXPLORE LINKS
            ================================= */}

            <div
              className="
                col-span-1
                min-w-0
                md:col-span-2
              "
            >
              <h3 className={footerHeadingStyle}>
                Explore
              </h3>

              <ul className="space-y-4">
                {exploreLinks.map((link) => (
                  <li key={link.to}>
                    <FilmLink
                      to={link.to}
                      className={footerLinkStyle}
                    >
                      {link.label}
                    </FilmLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* =================================
                SERVICES LINKS
            ================================= */}

            <div
              className="
                col-span-1
                min-w-0
                md:col-span-3
              "
            >
              <h3 className={footerHeadingStyle}>
                Services
              </h3>

              <ul className="space-y-4">
                {remainingServices.map(
                  (service) => (
                    <li key={service.id}>
                      <FilmLink
                        to="/services"
                        hash={service.id}
                        className={footerLinkStyle}
                      >
                        {service.label}
                      </FilmLink>
                    </li>
                  )
                )}

                {/* PHOTOGRAPHY AND FILM SUPPORT */}

                <li>
                  <FilmLink
                    to="/services"
                    hash={outsourceService.id}
                    className={footerLinkStyle}
                  >
                    {outsourceService.label}
                  </FilmLink>
                </li>
              </ul>
            </div>

            {/* =================================
                STUDIO AND SOCIAL LINKS
            ================================= */}

            <div
              className="
                col-span-2
                min-w-0
                md:col-span-2
              "
            >
              <h3 className={footerHeadingStyle}>
                Studio
              </h3>

              <ul className="space-y-4">
                {/* CONFIGURED CONTACT CHANNELS */}

                {channels.map((channel) => (
                  <li key={channel.key}>
                    <a
                      href={channel.href}
                      target={
                        channel.href.startsWith(
                          "http"
                        )
                          ? "_blank"
                          : undefined
                      }
                      rel="noopener noreferrer"
                      className={footerLinkStyle}
                    >
                      <span>
                        {channel.label}
                      </span>

                      <ArrowUpRight
                        aria-hidden="true"
                        size={14}
                        strokeWidth={1.5}
                        className="
                          shrink-0
                          opacity-40
                          transition-all
                          duration-300
                          group-hover:-translate-y-0.5
                          group-hover:translate-x-0.5
                          group-hover:opacity-100
                        "
                      />
                    </a>
                  </li>
                ))}

                {/* GET IN TOUCH */}

                <li>
                  <FilmLink
                    to="whatsapp"
                    className={footerLinkStyle}
                  >
                    Get in Touch
                  </FilmLink>
                </li>

                {/* BOOK A DATE */}

                <li>
                  <FilmLink
                    to="whatsapp"
                    search={{
                      intent: "booking",
                    }}
                    className={footerLinkStyle}
                  >
                    Book a Date
                  </FilmLink>
                </li>
              </ul>

              {/* =================================
                  NEW CINEMATIC ILLUSTRATION
                  BOTTOM RIGHT FREE SPACE
              ================================= */}

              <CinemaIllustration />
            </div>
          </div>

          {/* ===================================
              FOOTER COPYRIGHT SECTION
          =================================== */}

          <div
            className="
              mt-12
              flex
              flex-col
              gap-6
              border-t
              border-white/15
              pt-7
              text-[12px]
              text-white/55
              md:mt-16
              md:flex-row
              md:items-center
              md:justify-between
            "
          >
            {/* COPYRIGHT */}

            <p className="leading-relaxed">
              © {new Date().getFullYear()}{" "}
              Feelora Films and Photography.
              All rights reserved.
            </p>

            {/* TRAVEL INFORMATION */}

            <p
              className="
                font-mono
                text-[9px]
                uppercase
                leading-relaxed
                tracking-[0.18em]
                text-white/50
                md:text-[10px]
              "
            >
              {siteConfig.studio.travel}
            </p>

            {/* BACK TO TOP BUTTON */}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="
                group
                inline-flex
                w-fit
                items-center
                gap-3
                pr-14
                font-mono
                text-[9px]
                uppercase
                tracking-[0.18em]
                text-white/60
                transition-colors
                duration-300
                hover:text-white
                md:text-[10px]
              "
            >
              Back to Top

              <span
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/25
                  transition-all
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:border-white
                  group-hover:bg-white
                  group-hover:text-black
                "
              >
                <ArrowUp
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}