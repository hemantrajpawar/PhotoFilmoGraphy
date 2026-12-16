import { ArrowDown, ArrowRight } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";
import FilmReel from "@/components/home/FilmReel";
import StatsSection from "@/components/home/StatsSection";

export default function ReelHero() {
  return (
    <section className="scene relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_80%_48%,hsl(var(--primary)/.09),transparent_65%)]">
      <div className="mx-auto grid w-full max-w-[1920px] flex-1 items-center gap-[2dvh] py-[2.5dvh] lg:grid-cols-[44%_minmax(0,1fr)] lg:gap-0 lg:py-[6dvh]">
        <div className="px-5 sm:px-10 lg:pl-[6vw] lg:pr-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-primary/70" />
            Films &amp; photography
          </p>
          <h1 className="mt-[2dvh] font-heading text-[clamp(2.25rem,min(13vw,6.9dvh),5.5rem)] leading-[.96] tracking-[-.025em] lg:text-[min(6.75vw,11.4dvh,8rem)]">
            Some moments
            <br /> deserve a <br className="hidden lg:block" />
            <em className="whitespace-nowrap text-primary">second look.</em>
          </h1>
          <p className="mt-[2dvh] max-w-[24rem] text-[15px] leading-relaxed text-foreground/75 md:text-base">
            Wedding films, portraits and family celebrations, with an eye for the little things.
          </p>
          <FilmLink to="/about" className="action-link mt-[1dvh]">
            About the studio <ArrowRight size={16} aria-hidden />
          </FilmLink>
        </div>
        <div className="min-w-0">
          <FilmReel />
        </div>
      </div>
      <div className="mx-5 flex items-center justify-between gap-4 border-t border-border py-[2dvh] sm:py-[3.4dvh] pr-14 sm:mx-10 lg:mx-[6vw]">
        <StatsSection />
        <a
          href="#wedding"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("wedding")
              ?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
          }}
          className="eyebrow hidden items-center gap-4 hover:text-foreground sm:inline-flex"
        >
          Scroll to explore <ArrowDown size={16} aria-hidden />
        </a>
      </div>
    </section>
  );
}
