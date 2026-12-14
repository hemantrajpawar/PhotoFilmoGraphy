import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";
import { outsourceService, studioServices } from "@/lib/servicesData";

function MenuLink({ to, hash, label, note, onNavigate }) {
  return (
    <li>
      <FilmLink
        to={to}
        hash={hash}
        data-menu-item
        onClick={onNavigate}
        className="group flex items-baseline justify-between gap-4 py-2"
      >
        <span className="font-heading text-[19px] leading-none text-foreground transition-colors group-hover:text-primary">
          {label}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          {note}
        </span>
      </FilmLink>
    </li>
  );
}

export default function ServicesMenu({ pathname }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const active = pathname === "/services";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  const focusFirstItem = () => {
    requestAnimationFrame(() => {
      wrapRef.current?.querySelector("[data-menu-item]")?.focus();
    });
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            focusFirstItem();
          }
        }}
        className={`flex items-center gap-1.5 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors ${
          active ? "text-primary" : "text-foreground/70 hover:text-foreground"
        }`}
      >
        Our Services
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[440px] -translate-x-1/2 border border-border bg-background p-6 shadow-[0_24px_70px_-45px_rgba(16,16,16,0.6)]">
          <p className="eyebrow">Studio</p>
          <ul className="mt-3">
            {studioServices.map((service) => (
              <MenuLink
                key={service.id}
                to="/services"
                hash={service.id}
                label={service.label}
                note={service.menuNote}
                onNavigate={() => setOpen(false)}
              />
            ))}
          </ul>
          <div className="my-4 h-px w-full bg-border" />
          <p className="eyebrow">Outsource</p>
          <ul className="mt-3">
            <MenuLink
              to="/services"
              hash={outsourceService.id}
              label={outsourceService.label}
              note={outsourceService.menuNote}
              onNavigate={() => setOpen(false)}
            />
          </ul>
        </div>
      )}
    </div>
  );
}