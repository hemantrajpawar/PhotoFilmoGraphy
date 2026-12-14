import { Suspense, lazy, useRef, useState } from "react";
import { ClientOnly, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";
import ServicesMenu from "@/components/site/ServicesMenu";
import MobileMenu from "@/components/site/MobileMenu";

const ReelMark = lazy(() => import("@/components/site/ReelMark"));

const BEFORE_SERVICES = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
];

const AFTER_SERVICES = [
  { label: "Wedding Events", to: "/services", hash: "wedding-events" },
  { label: "Our Gallery", to: "/gallery" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact Us", to: "/contact" },
];

function NavItem({ item, active }) {
  return (
    <FilmLink
      to={item.to}
      hash={item.hash}
      aria-current={active ? "page" : undefined}
      className={`relative py-2 text-[10px] uppercase tracking-[0.2em] transition-colors ${
        active ? "text-primary" : "text-foreground/70 hover:text-foreground"
      }`}
    >
      {item.label}
      {active && (
        <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-px bg-primary" />
      )}
    </FilmLink>
  );
}

export default function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <>
      <header className="sticky top-0 z-[90] border-b border-border bg-background/95 backdrop-blur-sm">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-6 px-5 md:px-8 lg:h-[88px] lg:px-12">
        <FilmLink
          to="/"
          className="group flex items-center gap-3"
          aria-label="Feelora Films and Photography — home"
        >
          <span className="-ml-1 transition-transform duration-500 group-hover:scale-[1.04]">
            <ClientOnly fallback={<span aria-hidden="true" className="block h-11 w-11" />}>
              <Suspense fallback={<span aria-hidden="true" className="block h-11 w-11" />}>
                <ReelMark size={44} />
              </Suspense>
            </ClientOnly>
          </span>
          <span className="flex flex-col justify-center leading-none">
            <span className="font-heading text-[26px] leading-none tracking-[-0.01em] lg:text-[30px]">
              Feelora
            </span>
            <span className="mt-1.5 hidden font-mono text-[8px] uppercase tracking-[0.3em] text-muted-foreground sm:block">
              Films and Photography
            </span>
          </span>
        </FilmLink>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {BEFORE_SERVICES.map((item) => (
            <NavItem key={item.to} item={item} active={isActive(item.to)} />
          ))}
          <ServicesMenu pathname={pathname} />
          {AFTER_SERVICES.map((item) => (
            <NavItem key={item.to + (item.hash || "")} item={item} active={isActive(item.to)} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <FilmLink
            to="/contact"
            search={{ intent: "quote" }}
            className="hidden border border-foreground/70 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground md:inline-block"
          >
            Get a Quote
          </FilmLink>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open menu"
            className="flex items-center gap-2 border border-foreground/25 px-3 py-2.5 transition-colors hover:border-foreground xl:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Menu</span>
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