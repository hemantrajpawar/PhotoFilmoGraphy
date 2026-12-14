import {
  Suspense,
  lazy,
  useRef,
  useState,
} from "react";

import {
  ClientOnly,
  useRouterState,
} from "@tanstack/react-router";

import { Menu } from "lucide-react";

import FilmLink from "@/components/site/FilmLink";
import ServicesMenu from "@/components/site/ServicesMenu";
import MobileMenu from "@/components/site/MobileMenu";

const ReelMark = lazy(
  () => import("@/components/site/ReelMark")
);

// ============================================
// NAVIGATION BEFORE SERVICES
// ============================================

const BEFORE_SERVICES = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About Us",
    to: "/about",
  },
];

// ============================================
// NAVIGATION AFTER SERVICES
// ============================================

const AFTER_SERVICES = [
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
// NAVIGATION ITEM
// SINGLE ANIMATED UNDERLINE
// ============================================

function NavItem({ item, active }) {
  return (
    <FilmLink
      to={item.to}
      hash={item.hash}
      aria-current={active ? "page" : undefined}
      className="
        group
        relative
        inline-flex
        items-center
        whitespace-nowrap
        py-2
        text-[10px]
        uppercase
        tracking-[0.2em]
        text-white
        no-underline
        transition-colors
        duration-300
        hover:no-underline
        focus-visible:no-underline
      "
    >
      {/* Navigation label */}
      {item.label}

      {/* Single underline for hover and active states */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          bottom-0
          left-0
          h-px
          w-full
          origin-center
          bg-white
          transition-transform
          duration-300
          ease-out
          ${
            active
              ? "scale-x-100"
              : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
          }
        `}
      />
    </FilmLink>
  );
}

// ============================================
// MAIN SITE HEADER
// ============================================

export default function SiteHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef = useRef(null);

  // Active navigation detection
  const isActive = (to) => {
    if (to === "/") {
      return pathname === "/";
    }

    return (
      pathname === to ||
      pathname.startsWith(`${to}/`)
    );
  };

  return (
    <>
      {/* =====================================
          MAIN BLACK HEADER
      ===================================== */}

      <header
        className="
          sticky
          top-0
          z-[90]
          bg-[#131112]
          text-white
        "
      >
        <div
          className="
            mx-auto
            flex
            h-[72px]
            max-w-[1600px]
            items-center
            justify-between
            gap-2
            px-3
            md:px-8
            lg:h-[88px]
            2xl:px-12
          "
        >
          {/* ===================================
              COMPANY LOGO AND PAPER STICKER
          =================================== */}

          <FilmLink
            to="/"
            aria-label="Feelora Films and Photography — home"
            className="
              relative
              isolate
              flex
              h-full
              w-[min(65vw,228px)]
              shrink-0
              items-center
              justify-center
              gap-1
              text-black
              no-underline
              hover:no-underline
              lg:w-[284px]
              lg:gap-2
            "
          >
            {/* Torn-paper background */}
            <span
              aria-hidden="true"
              className="
                absolute
                inset-0
                -z-10
                bg-center
                bg-no-repeat
              "
              style={{
                backgroundImage:
                  "url('/images/download_paper.jpg')",

                backgroundSize: "123% auto",

                maskImage:
                  "linear-gradient(to right, transparent, black 2%, black 98%, transparent)",
              }}
            />

            {/* Animated black reel logo */}
            <span
              className="
                flex
                shrink-0
                scale-75
                grayscale
                lg:scale-100
              "
            >
              <ClientOnly
                fallback={
                  <span className="size-11" />
                }
              >
                <Suspense
                  fallback={
                    <span className="size-11" />
                  }
                >
                  <ReelMark size={44} />
                </Suspense>
              </ClientOnly>
            </span>

            {/* Company name */}
            <span
              className="
                flex
                flex-col
                items-center
                leading-none
              "
            >
              <span
                className="
                  font-heading
                  text-[23px]
                  text-black
                  lg:text-[30px]
                "
              >
                Feelora
              </span>

              <span
                className="
                  mt-1
                  whitespace-nowrap
                  font-mono
                  text-[6px]
                  uppercase
                  tracking-[0.16em]
                  text-black
                  lg:text-[8px]
                "
              >
                Films and Photography
              </span>
            </span>
          </FilmLink>

          {/* ===================================
              DESKTOP NAVIGATION
          =================================== */}

          <nav
            className="
              hidden
              items-center
              gap-4
              xl:flex
              2xl:gap-6
              [&_button]:text-white
            "
            aria-label="Main"
          >
            {/* Home and About Us */}
            {BEFORE_SERVICES.map((item) => (
              <NavItem
                key={item.to}
                item={item}
                active={isActive(item.to)}
              />
            ))}

            {/* Services dropdown */}
            <ServicesMenu pathname={pathname} />

            {/* Remaining navigation links */}
            {AFTER_SERVICES.map((item) => (
              <NavItem
                key={item.to + (item.hash || "")}
                item={item}
                active={isActive(item.to)}
              />
            ))}
          </nav>

          {/* ===================================
              RIGHT SIDE BUTTONS
          =================================== */}

          <div className="flex items-center gap-3">

            {/* Get a Quote button */}
            <FilmLink
              to="/contact"
              search={{ intent: "quote" }}
              className="
                hidden
                whitespace-nowrap
                border
                border-white/70
                px-4
                py-2.5
                font-mono
                text-[10px]
                uppercase
                tracking-[0.22em]
                text-white
                no-underline
                transition-colors
                duration-300
                hover:border-white
                hover:bg-white/10
                hover:no-underline
                md:inline-block
              "
            >
              Get a Quote
            </FilmLink>

            {/* Mobile menu button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="
                flex
                items-center
                gap-2
                border
                border-white/50
                px-2
                py-2.5
                text-white
                transition-colors
                duration-300
                hover:border-white
                xl:hidden
              "
            >
              <Menu
                className="h-4 w-4"
                aria-hidden="true"
              />

              <span
                className="
                  hidden
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.2em]
                  min-[360px]:inline
                "
              >
                Menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* =====================================
          MOBILE NAVIGATION DRAWER
      ===================================== */}

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onClosed={() => menuButtonRef.current?.focus()}
        pathname={pathname}
      />
    </>
  );
}