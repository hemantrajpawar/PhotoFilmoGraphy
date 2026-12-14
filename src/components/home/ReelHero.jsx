import { ArrowRight } from "lucide-react";
import FilmLink from "@/components/site/FilmLink";
import FilmReel from "@/components/home/FilmReel";

function TornEdge() {
  return (
    <svg
      viewBox="0 0 1440 44"
      preserveAspectRatio="none"
      className="block h-8 w-full text-background md:h-10"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M0 44 L0 26 L28 30 L52 18 L74 27 L101 15 L126 24 L150 12 L178 22 L204 14 L232 26 L258 16 L286 25 L312 13 L340 23 L366 17 L394 27 L420 15 L448 24 L474 12 L502 22 L530 16 L558 26 L584 14 L612 23 L638 13 L666 25 L692 17 L720 27 L746 15 L774 24 L800 12 L828 22 L856 16 L884 26 L910 14 L938 23 L964 13 L992 25 L1018 17 L1046 27 L1072 15 L1100 24 L1126 12 L1154 22 L1182 16 L1210 26 L1236 14 L1264 23 L1290 13 L1318 25 L1344 17 L1372 27 L1400 15 L1428 24 L1440 20 L1440 44 Z"
      />
    </svg>
  );
}

export default function ReelHero() {
  return (
    <section className="on-dark relative bg-foreground text-background">
      <div className="grid items-center gap-10 px-5 pb-16 pt-12 md:px-8 lg:grid-cols-[40%_1fr] lg:gap-0 lg:pb-20 lg:pl-12 lg:pr-0 lg:pt-14">
        <div className="max-w-xl lg:pr-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/55">
            Feelora Films and Photography
          </p>
          <h1 className="mt-6 font-heading text-[clamp(2.6rem,7.4vw,4.7rem)] leading-[0.96] tracking-[-0.02em]">
            Some moments deserve a <span className="italic">second look.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-background/70 md:text-base">
            Wedding films, pre-wedding portraits, and family celebrations, photographed with an
            eye for the little things.
          </p>

          <div className="mt-9">
            <FilmLink
              to="/about"
              className="group relative inline-flex items-center gap-3 overflow-hidden border border-background/60 px-7 py-4 font-mono text-[10px] uppercase tracking-[0.26em] text-background transition-colors duration-300 hover:text-foreground focus-visible:text-foreground"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-background transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
              <span className="relative z-10">About the Studio</span>
              <ArrowRight className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            </FilmLink>
          </div>

          <p className="mt-8 font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-background/40">
            Move your pointer across the reel to bring the colour back.
          </p>
        </div>

        <div className="-mx-5 md:-mx-8 lg:mx-0 lg:pl-4">
          <FilmReel />
        </div>
      </div>
      <TornEdge />
    </section>
  );
}