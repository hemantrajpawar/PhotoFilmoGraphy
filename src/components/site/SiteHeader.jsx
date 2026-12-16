import { useRef, useState } from "react";

import { useRouterState } from "@tanstack/react-router";

import { Menu } from "lucide-react";

import FilmLink from "@/components/site/FilmLink";
import ServicesMenu from "@/components/site/ServicesMenu";
import MobileMenu from "@/components/site/MobileMenu";

import ReelMark from "@/components/site/ReelMark";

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
      className="group relative inline-flex items-center whitespace-nowrap py-2 text-[11px] uppercase tracking-[0.17em] text-foreground/85 hover:text-primary aria-[current=page]:text-primary no-underline transition-colors duration-300 hover:no-underline focus-visible:no-underline"
    >
      {/* Navigation label */}
      {item.label}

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
          bg-primary
          transition-transform
          duration-300
          ease-out
          ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"}
        `}
      />
    </FilmLink>
  );
}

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

    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-[90] bg-background/95 backdrop-blur-md shadow-[inset_0_-1px_0_hsl(var(--border))] text-foreground">
        <div className="mx-auto flex h-[var(--header-height)] max-w-[1600px] items-center justify-between gap-2 px-3 md:px-8 2xl:px-12">
          <FilmLink
            to="/"
            aria-label="Feelora Films and Photography — home"
            className="relative isolate flex h-full w-[min(61vw,213px)] shrink-0 items-center justify-center gap-1 text-black no-underline hover:no-underline lg:w-[258px] lg:gap-2"
          >
            {/* Torn-paper background */}
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-center bg-no-repeat sepia-[.55] brightness-90"
              style={{
                backgroundImage: "url('/images/download_paper.jpg')",

                backgroundSize: "123% auto",

                maskImage: "linear-gradient(to right, transparent, black 2%, black 98%, transparent)",
              }}
            />

            {/* Animated black reel logo */}
            <span className="flex shrink-0 scale-75 lg:scale-100">
              <ReelMark size={44} />
            </span>

            {/* Company name */}
            <span className="flex flex-col items-center leading-none">
              <span className="font-heading text-[23px] text-black lg:text-[30px]">Feelora</span>

              <span className="mt-1 whitespace-nowrap font-mono text-[7px] uppercase tracking-[0.16em] text-black lg:text-[8px]">
                Films and Photography
              </span>
            </span>
          </FilmLink>

          <nav className="hidden items-center gap-7 xl:flex 2xl:gap-10" aria-label="Main">
            {BEFORE_SERVICES.map((item) => (
              <NavItem key={item.to} item={item} active={isActive(item.to)} />
            ))}

            {/* Services dropdown */}
            <ServicesMenu pathname={pathname} />

            {/* Remaining navigation links */}
            {AFTER_SERVICES.map((item) => (
              <NavItem key={item.to + (item.hash || "")} item={item} active={isActive(item.to)} />
            ))}
          </nav>

          <div className="xl:hidden">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="flex items-center gap-2 border border-primary/45 px-2 py-2.5 text-primary transition-colors duration-300 hover:border-white xl:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] min-[360px]:inline">
                Menu
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onClosed={() => menuButtonRef.current?.focus()}
        pathname={pathname}
      />
    </>
  );
}
