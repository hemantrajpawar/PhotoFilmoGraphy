import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouterState } from "@tanstack/react-router";

import {
  X,
  Instagram,
  ArrowUpRight,
} from "lucide-react";

import FilmLink from "@/components/site/FilmLink";

import { useOverlay } from "@/components/site/OverlayContext";

import { siteConfig } from "@/lib/siteConfig";

// ============================================
// WHATSAPP ICON
// ============================================

function WhatsAppIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="
          M17.472 14.382
          c-.297-.149-1.758-.867-2.03-.967
          -.273-.099-.471-.148-.67.15
          -.197.297-.767.966-.94 1.164
          -.173.199-.347.223-.644.075
          -.297-.15-1.255-.463-2.39-1.475
          -.883-.788-1.48-1.761-1.653-2.059
          -.173-.297-.018-.458.13-.606
          .134-.133.298-.347.446-.52
          .149-.174.198-.298.298-.497
          .099-.198.05-.371-.025-.52
          -.075-.148-.669-1.611-.916-2.206
          -.242-.579-.487-.5-.669-.51
          -.173-.008-.371-.01-.57-.01
          -.198 0-.52.074-.792.372
          -.272.297-1.04 1.016-1.04 2.479
          0 1.462 1.065 2.875 1.213 3.074
          .149.198 2.096 3.2 5.076 4.487
          .709.306 1.262.489 1.693.625
          .712.227 1.36.195 1.871.118
          .571-.085 1.758-.718 2.006-1.412
          .248-.694.248-1.289.173-1.413
          -.074-.124-.272-.198-.57-.347
          m-5.421 7.403h-.004
          a9.87 9.87 0 0 1-5.031-1.378
          l-.361-.214-3.741.982.998-3.648
          -.235-.374
          a9.86 9.86 0 0 1-1.51-5.26
          c.001-5.45 4.436-9.884 9.888-9.884
          2.64 0 5.122 1.03 6.987 2.898
          a9.825 9.825 0 0 1 2.893 6.995
          c-.003 5.45-4.437 9.883-9.884 9.883
          M20.52 3.48
          A11.815 11.815 0 0 0 12.054 0
          C5.495 0 .16 5.335.157 11.892
          c0 2.096.547 4.142 1.588 5.945
          L.057 24l6.304-1.654
          a11.882 11.882 0 0 0 5.688 1.448
          h.005
          c6.557 0 11.892-5.335 11.895-11.893
          A11.821 11.821 0 0 0 20.52 3.48
        "
      />
    </svg>
  );
}

// ============================================
// SOCIAL MEDIA FLOATING ITEM
// ============================================

function SocialItem({
  open,
  label,
  icon,
  delay,
  reverseDelay,
  background,
  children,
}) {
  return (
    <div
      aria-hidden={!open}
      className={`
        transition-all
        duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        motion-reduce:transition-none

        ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-8 scale-75 opacity-0"
        }
      `}
      style={{
        transitionDelay: open
          ? `${delay}ms`
          : `${reverseDelay}ms`,

        transformOrigin: "right bottom",
      }}
    >
      {children(
        <>
          {/* ==================================
              FLOATING TEXT LABEL
          ================================== */}

          <span
            className="
              flex
              items-center
              gap-3
              whitespace-nowrap
              rounded-full
              border
              border-black/[0.06]
              bg-white/95
              px-5
              py-3
              text-[#171717]
              shadow-[0_8px_30px_rgba(0,0,0,0.12)]
              backdrop-blur-xl
              transition-all
              duration-300
              group-hover:-translate-x-1
              group-hover:bg-[#171717]
              group-hover:text-white
            "
          >
            <span
              className="
                font-heading
                text-[21px]
                leading-none
                tracking-[-0.01em]
                md:text-[24px]
              "
            >
              {label}
            </span>

            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.6}
              className="
                h-4
                w-4
                transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </span>

          {/* ==================================
              SOCIAL ICON
          ================================== */}

          <span
            className="
              relative
              flex
              h-[50px]
              w-[50px]
              shrink-0
              items-center
              justify-center
              rounded-full
              text-white
              shadow-[0_8px_25px_rgba(0,0,0,0.2)]
              transition-all
              duration-500
              group-hover:-translate-y-1
              group-hover:scale-110
              group-hover:rotate-[8deg]
              group-active:scale-95
              motion-reduce:transition-none
              md:h-[56px]
              md:w-[56px]
            "
            style={{
              background,
            }}
          >
            {/* Inner glossy effect */}

            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-[2px]
                rounded-full
                border
                border-white/20
                bg-gradient-to-b
                from-white/15
                to-transparent
              "
            />

            <span
              className="
                relative
                z-10
                transition-transform
                duration-300
                group-hover:scale-105
              "
            >
              {icon}
            </span>
          </span>
        </>
      )}
    </div>
  );
}

// ============================================
// MAIN FLOATING CONTACT COMPONENT
// ============================================

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  const wrapRef = useRef(null);

  const buttonRef = useRef(null);

  const { lightboxOpen } = useOverlay();

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  // ==========================================
  // INSTAGRAM CONFIGURATION
  // ==========================================

  const instagramURL =
    siteConfig.contact.instagram ||
    "https://www.instagram.com/";

  // ==========================================
  // CLOSE MENU
  // ==========================================

  const closeMenu = () => {
    setOpen(false);
  };

  // ==========================================
  // ESCAPE KEY AND OUTSIDE CLICK
  // ==========================================

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);

        buttonRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (
        wrapRef.current &&
        !wrapRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, [open]);

  // ==========================================
  // CLOSE ON ROUTE CHANGE
  // ==========================================

  useEffect(() => {
    setOpen(false);
  }, [pathname, lightboxOpen]);

  // ==========================================
  // HIDE DURING GALLERY LIGHTBOX
  // ==========================================

  if (lightboxOpen) return null;

  // ==========================================
  // COMMON LINK STYLING
  // ==========================================

  const socialLinkStyle = `
    group
    flex
    w-full
    items-center
    justify-end
    gap-3
    rounded-full
    outline-none
    focus-visible:ring-2
    focus-visible:ring-[#842e3b]
    focus-visible:ring-offset-4
    md:gap-4
  `;

  return (
    <div
      ref={wrapRef}
      className="
        fixed
        bottom-5
        right-5
        z-[95]
        flex
        flex-col
        items-end
        md:bottom-8
        md:right-8
      "
    >
      {/* =====================================
          SOCIAL MEDIA MENU
      ===================================== */}

      <div
        id="floating-social-menu"
        className={`
          absolute
          bottom-full
          right-0
          mb-4
          flex
          w-max
          flex-col
          items-end
          gap-4

          ${
            open
              ? "pointer-events-auto"
              : "pointer-events-none"
          }
        `}
      >
        {/* ===================================
            INSTAGRAM
        =================================== */}

        <SocialItem
          open={open}
          label="Instagram"
          delay={120}
          reverseDelay={0}
          background="
            radial-gradient(
              circle at 30% 105%,
              #fdf497 0%,
              #fdf497 5%,
              #fd5949 35%,
              #d6249f 65%,
              #285aeb 95%
            )
          "
          icon={
            <Instagram
              aria-hidden="true"
              strokeWidth={1.8}
              className="
                h-[25px]
                w-[25px]
                md:h-[28px]
                md:w-[28px]
              "
            />
          }
        >
          {(content) => (
            <a
              href={instagramURL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram"
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
              className={socialLinkStyle}
            >
              {content}
            </a>
          )}
        </SocialItem>

        {/* ===================================
            WHATSAPP
        =================================== */}

        <SocialItem
          open={open}
          label="WhatsApp"
          delay={30}
          reverseDelay={70}
          background="
            linear-gradient(
              145deg,
              #2ed573 0%,
              #25D366 45%,
              #128C7E 100%
            )
          "
          icon={
            <WhatsAppIcon
              className="
                h-[25px]
                w-[25px]
                md:h-[28px]
                md:w-[28px]
              "
            />
          }
        >
          {(content) => (
            <FilmLink
              to="whatsapp"
              aria-label="Chat with us on WhatsApp"
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
              className={socialLinkStyle}
            >
              {content}
            </FilmLink>
          )}
        </SocialItem>
      </div>

      {/* =====================================
          MAIN SAY HI BUTTON
      ===================================== */}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          setOpen((previous) => !previous);
        }}
        aria-expanded={open}
        aria-controls="floating-social-menu"
        aria-label={
          open
            ? "Close social links"
            : "Contact the studio"
        }
        className={`
          group
          relative
          flex
          h-[50px]
          w-[50px]
          items-center
          justify-center
          overflow-visible
          text-white
          shadow-[0_8px_28px_rgba(0,0,0,0.22)]
          outline-none
          transition-all
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          focus-visible:ring-2
          focus-visible:ring-[#842e3b]
          focus-visible:ring-offset-4
          active:scale-95
          motion-reduce:transition-none
          md:h-[56px]
          md:w-[56px]

          ${
            open
              ? "rotate-90 rounded-full bg-[#842e3b]"
              : "rotate-0 rounded-[4px] bg-[#111111] hover:rounded-2xl hover:bg-[#842e3b]"
          }
        `}
      >
        {/* ===================================
            SUBTLE ATTENTION RING
        =================================== */}

        {!open && (
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              rounded-[4px]
              border
              border-[#842e3b]/30
              motion-safe:animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]
            "
          />
        )}

        {/* ===================================
            SAY HI TEXT
        =================================== */}

        <span
          aria-hidden="true"
          className={`
            absolute
            whitespace-nowrap
            font-mono
            text-[9px]
            font-medium
            uppercase
            tracking-[0.12em]
            transition-all
            duration-300
            motion-reduce:transition-none
            md:text-[10px]

            ${
              open
                ? "scale-50 opacity-0"
                : "scale-100 opacity-100"
            }
          `}
        >
          Say Hi
        </span>

        {/* ===================================
            CLOSE ICON
        =================================== */}

        <X
          aria-hidden="true"
          strokeWidth={1.7}
          className={`
            absolute
            h-6
            w-6
            transition-all
            duration-500
            motion-reduce:transition-none

            ${
              open
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-50 opacity-0"
            }
          `}
        />
      </button>
    </div>
  );
}