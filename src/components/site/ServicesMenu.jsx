import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";

import { outsourceService, studioServices } from "@/lib/servicesData";

export default function ServicesMenu({ pathname }) {
  const [open, setOpen] = useState(false);

  const root = useRef(null);
  const button = useRef(null);
  const hover = useRef(false);

  const panel = useId();

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!open) return;

    function outside(e) {
      if (!root.current?.contains(e.target)) {
        setOpen(false);
      }
    }

    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }

    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && !open) {
          hover.current = true;
          setOpen(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && !root.current.contains(document.activeElement)) {
          setOpen(false);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      {/* Navigation button */}
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={(e) => {
          setOpen(Boolean(e.detail && hover.current) || !open);

          hover.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown") return;

          e.preventDefault();

          setOpen(true);

          requestAnimationFrame(() => {
            root.current?.querySelector("a")?.focus();
          });
        }}
        className="flex items-center gap-1.5 whitespace-nowrap py-2 text-[11px] uppercase tracking-[0.17em] text-foreground/85 hover:text-primary aria-expanded:text-primary"
      >
        <span className={pathname === "/services" ? "text-primary underline underline-offset-8" : ""}>
          Our Services
        </span>

        <ChevronDown size={14} aria-hidden="true" className={open ? "rotate-180" : ""} />
      </button>

      {/* Services dropdown */}
      <div
        id={panel}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 max-h-[75dvh] w-[360px] -translate-x-1/2 overflow-auto border border-border bg-popover px-5 py-2 text-foreground shadow-xl"
      >
        {[...studioServices, outsourceService].map((service) => (
          <FilmLink
            key={service.id}
            to="/services"
            hash={service.id}
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-3 border-b border-border px-2 py-4 last:border-0 hover:bg-accent focus-visible:bg-accent"
          >
            <span>
              {/* Service name */}
              <span className="block font-heading text-xl text-primary">{service.label}</span>

              {/* Service subtitle */}
              <span className="mt-1 block text-xs text-muted-foreground">{service.menuNote}</span>
            </span>

            {/* Navigation arrow */}
            <ArrowUpRight size={16} aria-hidden="true" />
          </FilmLink>
        ))}
      </div>
    </div>
  );
}
