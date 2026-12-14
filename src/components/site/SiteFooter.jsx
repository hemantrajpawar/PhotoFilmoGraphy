import { ArrowUp, ArrowUpRight } from "lucide-react";

import FilmLink from "@/components/site/FilmLink";


import {
  configuredChannels,
  siteConfig,
} from "@/lib/siteConfig";

import {
  outsourceService,
  studioServices,
} from "@/lib/servicesData";

const FOOTER_BLACK = "#080808";
// ============================================
// TORN PAPER BACKGROUND
// ============================================

function TornPaperEdge() {
  const tornPath = `
    M0 68
    L8 64 L15 66 L23 57 L30 59
    L39 47 L48 44 L55 35 L62 37
    L69 29 L79 32 L88 26 L96 30
    L105 31 L113 35 L125 34 L137 38
    L148 42 L159 40 L168 45 L180 44
    L191 48 L202 46 L213 51 L221 48
    L234 54 L244 53 L256 59 L265 56
    L274 61 L284 60 L297 65 L306 64
    L319 69 L330 67 L342 70 L355 66
    L366 68 L378 61 L387 63 L399 57
    L411 55 L421 48 L432 51 L442 46
    L455 49 L465 52 L476 51 L489 57
    L500 55 L514 62 L525 61 L537 67
    L547 66 L560 73 L570 70 L582 75
    L595 77 L607 73 L620 76 L632 69
    L643 68 L654 62 L664 64 L677 58
    L690 54 L700 48 L710 52 L723 44
    L735 42 L748 37 L760 39 L771 35
    L782 39 L794 38 L806 44 L817 41
    L829 48 L840 46 L853 53 L864 51
    L876 57 L887 55 L899 61 L910 59
    L922 63 L934 60 L947 62 L959 56
    L971 57 L982 51 L995 48 L1006 42
    L1019 45 L1032 36 L1043 38 L1054 31
    L1066 29 L1078 23 L1090 27 L1101 24
    L1114 29 L1127 27 L1139 33 L1151 31
    L1163 37 L1176 36 L1189 42 L1201 40
    L1214 46 L1226 44 L1239 51 L1251 49
    L1263 55 L1276 54 L1288 60 L1300 58
    L1313 65 L1326 63 L1338 70 L1351 68
    L1364 73 L1376 71 L1388 78 L1400 75
    L1413 81 L1427 79 L1440 85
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
          {/* Paper shadow */}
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

          {/* Natural paper texture */}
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

        {/* Grey paper backing */}
        <path
          d={tornPath}
          fill="#d1d1d1"
          transform="translate(0,-9)"
          filter="url(#footerPaperShadow)"
        />

        {/* White torn paper layer */}
        <path
          d={tornPath}
          fill="#ffffff"
          transform="translate(0,-6)"
          filter="url(#footerPaperTexture)"
        />

        {/* Main black paper layer */}
        {/* Main black torn-paper layer */}
<path
  d={tornPath}
  fill={FOOTER_BLACK}
/>

{/* Seamless connection to footer */}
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
// FOOTER NAVIGATION LINKS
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
    label: "Contact Us",
    to: "/contact",
  },
];

// ============================================
// SHARED FOOTER LINK STYLE
// ============================================

const footerLinkStyle = `
  group
  inline-flex
  items-center
  gap-2
  text-[15px]
  leading-relaxed
  text-white/70
  transition-all
  duration-300
  hover:translate-x-1
  hover:text-white
`;

// ============================================
// SHARED FOOTER HEADING STYLE
// ============================================

const footerHeadingStyle = `
  mb-6
  font-mono
  text-[11px]
  uppercase
  tracking-[0.25em]
  text-white
`;

// ============================================
// MAIN FOOTER
// ============================================

export default function SiteFooter() {
  const channels = configuredChannels();

  // Keep wedding events separate
  const remainingServices = studioServices.filter(
    (service) => service.id !== "wedding-events"
  );

  // Scroll to top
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
    w-full
    overflow-hidden
    bg-transparent
  "
>
  {/* Torn paper edge */}
  <TornPaperEdge />

  {/* Matching black footer */}
  <div
    className="
      relative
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
            max-w-[1600px]
            px-6
            pb-8
            pt-10
            md:px-10
            md:pt-14
            lg:px-16
            lg:pt-16
          "
        >
          {/* ===================================
              MAIN FOOTER CONTENT
          =================================== */}

          <div
            className="
              grid
              grid-cols-2
              gap-x-8
              gap-y-12
              md:grid-cols-12
              md:gap-8
              lg:gap-12
            "
          >
            {/* =================================
                COMPANY BRANDING
            ================================= */}

            <div
              className="
                col-span-2
                md:col-span-5
              "
            >
              <FilmLink
                to="/"
                aria-label="Feelora Films and Photography — Home"
                className="
                  inline-flex
                  flex-col
                  items-start
                "
              >
                {/* Company name */}
                <span
                  className="
                    font-heading
                    text-[clamp(3.5rem,6vw,6rem)]
                    leading-none
                    tracking-[-0.035em]
                    text-white
                  "
                >
                  Feelora
                </span>

                {/* Company subtitle */}
                <span
                  className="
                    mt-3
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.35em]
                    text-white/60
                    md:text-[10px]
                  "
                >
                  Films and Photography
                </span>
              </FilmLink>

              {/* Studio description */}
              <p
                className="
                  mt-7
                  max-w-sm
                  text-[15px]
                  leading-[1.9]
                  text-white/65
                "
              >
                {siteConfig.studio.description}
              </p>

              {/* Enquiry button */}
              <FilmLink
                to="/contact"
                search={{ intent: "quote" }}
                className="
                  group
                  mt-8
                  inline-flex
                  items-center
                  gap-5
                  rounded-full
                  border
                  border-white/40
                  px-6
                  py-3.5
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.2em]
                  text-white
                  transition-all
                  duration-300
                  hover:border-white
                  hover:bg-white
                  hover:text-black
                "
              >
                Enquire Now

                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </FilmLink>
            </div>

            {/* =================================
                EXPLORE LINKS
            ================================= */}

            <div
              className="
                col-span-1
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
                md:col-span-3
              "
            >
              <h3 className={footerHeadingStyle}>
                Services
              </h3>

              <ul className="space-y-4">
                {remainingServices.map((service) => (
                  <li key={service.id}>
                    <FilmLink
                      to="/services"
                      hash={service.id}
                      className={footerLinkStyle}
                    >
                      {service.label}
                    </FilmLink>
                  </li>
                ))}

                {/* Outsource service */}
                <li>
                  <FilmLink
                    to="/services"
                    hash={outsourceService.id}
                    className={footerLinkStyle}
                  >
                    Photography & Film Support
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
                {channels.map((channel) => (
                  <li key={channel.key}>
                    <a
                      href={channel.href}
                      target={
                        channel.href.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel="noopener noreferrer"
                      className={`
                        ${footerLinkStyle}
                        max-w-full
                        [overflow-wrap:anywhere]
                      `}
                    >
                      <span>
                        {channel.label}
                      </span>

                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="
                          shrink-0
                          opacity-50
                          transition-all
                          duration-300
                          group-hover:opacity-100
                        "
                      />
                    </a>
                  </li>
                ))}

                <li>
                  <FilmLink
                    to="/contact"
                    className={footerLinkStyle}
                  >
                    Get in Touch
                  </FilmLink>
                </li>

                <li>
                  <FilmLink
                    to="/contact"
                    search={{ intent: "booking" }}
                    className={footerLinkStyle}
                  >
                    Book a Date
                  </FilmLink>
                </li>
              </ul>
            </div>
          </div>

          

          {/* ===================================
              COPYRIGHT SECTION
          =================================== */}

          <div
            className="
              mt-10
              flex
              flex-col
              gap-4
              border-t
              border-white/10
              pt-6
              text-[12px]
              text-white/55
              md:flex-row
              md:items-center
              md:justify-between
            "
          >
            <p>
              © {new Date().getFullYear()}{" "}
              Feelora Films and Photography.
              All rights reserved.
            </p>

            <p
              className="
                font-mono
                text-[10px]
                uppercase
                tracking-[0.18em]
                text-white/50
              "
            >
              {siteConfig.studio.travel}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}