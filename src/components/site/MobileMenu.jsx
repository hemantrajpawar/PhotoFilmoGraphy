import { useEffect } from "react";
import { X } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";
import { outsourceService, studioServices } from "@/lib/servicesData";

function Item({ to, hash, label, small, onClose, active }) {
  return (
    <li>
      <FilmLink
        to={to}
        hash={hash}
        onClick={onClose}
        aria-current={active ? "page" : undefined}
        className={
          small
            ? `block py-2 text-[15px] ${active ? "text-primary" : "text-foreground/80"}`
            : `block py-1.5 font-heading text-[27px] leading-tight ${active ? "text-primary" : "text-foreground"}`
        }
      >
        {label}
      </FilmLink>
    </li>
  );
}

export default function MobileMenu({ open, onClose, onClosed, pathname }) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const close = () => {
    onClose();
    requestAnimationFrame(() => onClosed?.());
  };

  return (
    <div className="fixed inset-0 z-[130] flex flex-col bg-background xl:hidden">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
        <span className="font-heading text-2xl leading-none">Feelora</span>
        <button
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="flex items-center gap-2 border border-foreground/25 px-3 py-2"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Close</span>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-5 py-8" aria-label="Mobile">
        <ul>
          <Item to="/" label="Home" onClose={close} active={pathname === "/"} />
          <Item to="/about" label="About Us" onClose={close} active={pathname === "/about"} />
        </ul>

        <p className="eyebrow mt-8">Our Services — Studio</p>
        <ul className="mt-3">
          {studioServices.map((service) => (
            <Item
              key={service.id}
              to="/services"
              hash={service.id}
              label={service.label}
              small
              onClose={close}
            />
          ))}
        </ul>

        <p className="eyebrow mt-6">Outsource</p>
        <ul className="mt-3">
          <Item
            to="/services"
            hash={outsourceService.id}
            label={outsourceService.label}
            small
            onClose={close}
          />
        </ul>

        <ul className="mt-8 border-t border-border pt-4">
          <Item to="/gallery" label="Our Gallery" small onClose={close} active={pathname === "/gallery"} />
          <Item
            to="/testimonials"
            label="Testimonials"
            small
            onClose={close}
            active={pathname === "/testimonials"}
          />
          <Item to="/contact" label="Contact Us" small onClose={close} active={pathname === "/contact"} />
        </ul>
      </nav>

      <div className="shrink-0 border-t border-border p-5">
        <FilmLink
          to="/contact"
          search={{ intent: "quote" }}
          onClick={close}
          className="block bg-primary px-5 py-4 text-center font-mono text-[11px] uppercase tracking-[0.24em] text-primary-foreground"
        >
          Get a Quote
        </FilmLink>
      </div>
    </div>
  );
}