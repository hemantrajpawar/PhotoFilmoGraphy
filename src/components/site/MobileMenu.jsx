import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X, ArrowUpRight, ChevronRight } from "lucide-react";

import FilmLink from "@/components/site/FilmLink";

import {
  outsourceService,
  studioServices,
} from "@/lib/servicesData";

// ============================================
// INDIVIDUAL NAVIGATION ITEM
// ============================================

function Item({
  to,
  hash,
  label,
  small = false,
  onClose,
  active = false,
}) {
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
          ${
            small
              ? "py-3 text-[16px]"
              : "py-3 font-heading text-[30px] leading-tight"
          }
          ${
            active
              ? "text-white"
              : "text-white/75 hover:text-white"
          }
        `}
      >
        <span className="relative">
          {label}

          {/* Active page underline */}
          {active && (
            <span
              aria-hidden="true"
              className="
                absolute
                -bottom-1
                left-0
                h-px
                w-full
                bg-white
              "
            />
          )}
        </span>

        {/* Navigation arrow */}
        {small ? (
          <ChevronRight
            aria-hidden="true"
            className="
              h-4
              w-4
              shrink-0
              text-white/50
              transition-transform
              duration-300
              group-hover:translate-x-1
              group-hover:text-white
            "
          />
        ) : (
          <ArrowUpRight
            aria-hidden="true"
            className="
              h-5
              w-5
              shrink-0
              text-white/60
              transition-transform
              duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
              group-hover:text-white
            "
          />
        )}
      </FilmLink>
    </li>
  );
}

// ============================================
// MOBILE MENU
// ============================================

export default function MobileMenu({
  open,
  onClose,
  onClosed,
  pathname,
}) {
  const closeButtonRef = useRef(null);

  const currentHash = useRouterState({
    select: (state) => state.location.hash,
  });

  // Exclude Wedding Events from the services list
  const remainingServices = studioServices.filter(
    (service) => service.id !== "wedding-events"
  );

  // Close menu and restore focus
  const close = () => {
    onClose();

    requestAnimationFrame(() => {
      onClosed?.();
    });
  };

  // ============================================
  // LOCK BACKGROUND SCROLL AND HANDLE ESCAPE
  // ============================================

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

      document.removeEventListener(
        "keydown",
        onKeyDown
      );
    };
  }, [open, onClose, onClosed]);

  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-[130]
        flex
        h-[100dvh]
        flex-col
        bg-[#131112]
        text-white
        xl:hidden
      "
    >
      {/* =========================================
          MOBILE MENU HEADER
      ========================================= */}

      <div
        className="
          flex
          h-[76px]
          shrink-0
          items-center
          justify-between
          border-b
          border-white/15
          px-6
        "
      >
        {/* Company name */}
        <FilmLink
          to="/"
          onClick={close}
          aria-label="Feelora Films and Photography — Home"
          className="flex flex-col leading-none"
        >
          <span
            className="
              font-heading
              text-[30px]
              leading-none
              text-white
            "
          >
            Feelora
          </span>

          <span
            className="
              mt-1.5
              font-mono
              text-[8px]
              uppercase
              tracking-[0.25em]
              text-white/65
            "
          >
            Films and Photography
          </span>
        </FilmLink>

        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="
            flex
            items-center
            gap-2
            border
            border-white/30
            px-3
            py-2.5
            text-white
            transition-colors
            duration-300
            hover:border-white
            hover:bg-white/10
          "
        >
          <X
            className="h-4 w-4"
            aria-hidden="true"
          />

          <span
            className="
              font-mono
              text-[10px]
              uppercase
              tracking-[0.2em]
            "
          >
            Close
          </span>
        </button>
      </div>

      {/* =========================================
          SCROLLABLE NAVIGATION
      ========================================= */}

      <nav
        className="
          min-h-0
          flex-1
          overflow-y-auto
          overscroll-contain
          px-6
          py-6
        "
        aria-label="Mobile"
      >
        {/* =====================================
            MAIN NAVIGATION
        ===================================== */}

        <ul className="divide-y divide-white/10">
          <Item
            to="/"
            label="Home"
            onClose={close}
            active={pathname === "/"}
          />

          <Item
            to="/about"
            label="About Us"
            onClose={close}
            active={pathname === "/about"}
          />

          {/* Dedicated Wedding Events page */}
          <Item
            to="/wedding-events"
            label="Wedding Events"
            onClose={close}
            active={pathname === "/wedding-events"}
          />
        </ul>

        {/* =====================================
            OUR SERVICES
        ===================================== */}

        <div
          className="
            mt-6
            border-t
            border-white/15
            pt-6
          "
        >
          {/* Services heading */}
          <FilmLink
            to="/services"
            onClick={close}
            className="
              flex
              items-center
              justify-between
              font-mono
              text-[11px]
              uppercase
              tracking-[0.25em]
              text-white/60
              transition-colors
              hover:text-white
            "
          >
            Our Services

            <ArrowUpRight
              className="h-4 w-4"
              aria-hidden="true"
            />
          </FilmLink>

          {/* Pre-Wedding and Baby Shower */}
          <ul className="mt-3 divide-y divide-white/10">
            {remainingServices.map((service) => (
              <Item
                key={service.id}
                to="/services"
                hash={service.id}
                label={service.label}
                small
                onClose={close}
                active={
                  pathname === "/services" &&
                  currentHash === service.id
                }
              />
            ))}
          </ul>
        </div>

        {/* =====================================
            OUTSOURCE SERVICES
        ===================================== */}

        <div
          className="
            mt-5
            border-t
            border-white/15
            pt-6
          "
        >
          <p
            className="
              font-mono
              text-[11px]
              uppercase
              tracking-[0.25em]
              text-white/60
            "
          >
            Outsource
          </p>

          <ul className="mt-3">
            <Item
              to="/services"
              hash={outsourceService.id}
              label={outsourceService.label}
              small
              onClose={close}
              active={
                pathname === "/services" &&
                currentHash === outsourceService.id
              }
            />
          </ul>
        </div>

        {/* =====================================
            OTHER NAVIGATION LINKS
        ===================================== */}

        <ul
          className="
            mt-6
            divide-y
            divide-white/10
            border-t
            border-white/15
            pt-4
          "
        >
          <Item
            to="/gallery"
            label="Our Gallery"
            onClose={close}
            active={pathname === "/gallery"}
          />

          <Item
            to="/testimonials"
            label="Testimonials"
            onClose={close}
            active={pathname === "/testimonials"}
          />

          <Item
            to="/contact"
            label="Contact Us"
            onClose={close}
            active={pathname === "/contact"}
          />
        </ul>
      </nav>

      {/* =========================================
          FIXED BOTTOM QUOTE BUTTON
      ========================================= */}

      <div
        className="
          shrink-0
          border-t
          border-white/15
          bg-[#131112]
          px-6
          pt-5
          pb-[max(1.25rem,env(safe-area-inset-bottom))]
        "
      >
        <FilmLink
          to="/contact"
          search={{ intent: "quote" }}
          onClick={close}
          className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-3
            border
            border-white
            bg-white
            px-5
            py-4
            font-mono
            text-[11px]
            uppercase
            tracking-[0.24em]
            text-black
            transition-colors
            duration-300
            hover:bg-transparent
            hover:text-white
          "
        >
          Get a Quote

          <ArrowUpRight
            aria-hidden="true"
            className="
              h-4
              w-4
              transition-transform
              duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
            "
          />
        </FilmLink>
      </div>
    </div>
  );
}