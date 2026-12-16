import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X, ArrowUpRight, ChevronRight } from "lucide-react";

import FilmLink from "@/components/site/FilmLink";

import { outsourceService, studioServices } from "@/lib/servicesData";

function Item({ to, hash, label, small = false, onClose, active = false }) {
  return (
    <li>
      <FilmLink
        to={to}
        hash={hash}
        onClick={onClose}
        aria-current={active ? "page" : undefined}
        className={`
          group
          flex
          items-center
          justify-between
          gap-4
          transition-colors
          duration-300
          ${small ? "py-3 text-[16px]" : "py-3 font-heading text-[30px] leading-tight"}
          ${active ? "text-primary" : "text-foreground/75 hover:text-primary"}
        `}
      >
        <span className="relative">
          {label}

          {active && (
            <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full bg-primary" />
          )}
        </span>

        {/* Navigation arrow */}
        {small ? (
          <ChevronRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-foreground/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary"
          />
        ) : (
          <ArrowUpRight
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
          />
        )}
      </FilmLink>
    </li>
  );
}

export default function MobileMenu({ open, onClose, onClosed, pathname }) {
  const closeButtonRef = useRef(null);

  const currentHash = useRouterState({
    select: (state) => state.location.hash,
  });

  // Exclude Wedding Events from the services list
  const remainingServices = studioServices.filter((service) => service.id !== "wedding-events");

  // Close menu and restore focus
  const close = () => {
    onClose();

    requestAnimationFrame(() => {
      onClosed?.();
    });
  };

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();

        requestAnimationFrame(() => {
          onClosed?.();
        });
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;

      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, onClosed]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[130] flex h-[100dvh] flex-col bg-background text-foreground xl:hidden">
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-border px-6">
        {/* Company name */}
        <FilmLink
          to="/"
          onClick={close}
          aria-label="Feelora Films and Photography — Home"
          className="flex flex-col leading-none"
        >
          <span className="font-heading text-[30px] leading-none text-foreground">Feelora</span>

          <span className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.25em] text-foreground/65">
            Films and Photography
          </span>
        </FilmLink>

        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="flex items-center gap-2 border border-white/30 px-3 py-2.5 text-foreground transition-colors duration-300 hover:border-primary hover:bg-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />

          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Close</span>
        </button>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6" aria-label="Mobile">
        <ul className="divide-y divide-border">
          <Item to="/" label="Home" onClose={close} active={pathname === "/"} />

          <Item to="/about" label="About Us" onClose={close} active={pathname === "/about"} />

          {/* Dedicated Wedding Events page */}
          <Item
            to="/wedding-events"
            label="Wedding Events"
            onClose={close}
            active={pathname === "/wedding-events"}
          />
        </ul>

        <div className="mt-6 border-t border-border pt-6">
          {/* Services heading */}
          <FilmLink
            to="/services"
            onClick={close}
            className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-primary transition-colors hover:text-primary"
          >
            Our Services
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </FilmLink>

          {/* Pre-Wedding and Baby Shower */}
          <ul className="mt-3 divide-y divide-border">
            {remainingServices.map((service) => (
              <Item
                key={service.id}
                to="/services"
                hash={service.id}
                label={service.label}
                small
                onClose={close}
                active={pathname === "/services" && currentHash === service.id}
              />
            ))}
          </ul>
        </div>

        <div className="mt-5 border-t border-border pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">Outsource</p>

          <ul className="mt-3">
            <Item
              to="/services"
              hash={outsourceService.id}
              label={outsourceService.label}
              small
              onClose={close}
              active={pathname === "/services" && currentHash === outsourceService.id}
            />
          </ul>
        </div>

        <ul className="mt-6 divide-y divide-border border-t border-border pt-4">
          <Item to="/gallery" label="Our Gallery" onClose={close} active={pathname === "/gallery"} />

          <Item
            to="/testimonials"
            label="Testimonials"
            onClose={close}
            active={pathname === "/testimonials"}
          />

          <Item to="whatsapp" label="WhatsApp" onClose={close} />
        </ul>
      </nav>
    </div>
  );
}
