import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";
import { useOverlay } from "@/components/site/OverlayContext";
import { configuredChannels } from "@/lib/siteConfig";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const { lightboxOpen } = useOverlay();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const channels = configuredChannels();
  const onContactPage = pathname === "/contact";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (lightboxOpen) return null;

  return (
    <div
      ref={wrapRef}
      className={`fixed bottom-4 right-4 z-[95] md:bottom-6 md:right-6 ${
        onContactPage ? "hidden md:block" : ""
      }`}
    >
      {open && (
        <div className="absolute bottom-full right-0 mb-3 w-[268px] border border-border bg-background p-4 shadow-[0_24px_60px_-35px_rgba(16,16,16,0.55)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-heading text-xl leading-none">Talk to the studio</p>
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Enquiries and bookings
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close contact tray"
              className="-mr-1 -mt-1 p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-4 space-y-1 border-t border-border pt-3 text-sm">
            {channels.map((channel) => (
              <li key={channel.key}>
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center justify-between py-1.5 text-foreground/80 transition-colors hover:text-primary"
                >
                  <span>{channel.label}</span>
                  <span aria-hidden="true" className="font-mono text-[10px] text-muted-foreground">
                    ↗
                  </span>
                </a>
              </li>
            ))}
            {channels.length === 0 && (
              <li className="py-1.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
                Direct channels are being set up. Use the contact page for now.
              </li>
            )}
          </ul>

          <FilmLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 block border border-foreground px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.22em] transition-colors hover:bg-foreground hover:text-background"
          >
            Contact Us
          </FilmLink>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label="Contact the studio"
        className="flex h-12 w-12 items-center justify-center border border-foreground bg-foreground text-background transition-colors hover:bg-primary hover:border-primary"
      >
        {open ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <span className="font-mono text-[9px] uppercase tracking-[0.12em]">Say hi</span>
        )}
      </button>
    </div>
  );
}