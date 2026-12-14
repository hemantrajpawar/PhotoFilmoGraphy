import FilmLink from "@/components/site/FilmLink";

export default function ClosingInvite() {
  return (
    <section className="on-dark bg-foreground text-background">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-24 lg:px-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/50">
          Tell us what you're planning
        </p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
          <h2 className="max-w-2xl font-heading text-[clamp(2.2rem,5.6vw,4rem)] leading-[1.0] tracking-[-0.02em]">
            A date, a place, and the people who will be in the room.
          </h2>
          <FilmLink
            to="/contact"
            search={{ intent: "quote" }}
            className="border border-background px-7 py-4 font-mono text-[10px] uppercase tracking-[0.24em] text-background transition-colors hover:bg-background hover:text-foreground"
          >
            Get a Quote
          </FilmLink>
        </div>
      </div>
    </section>
  );
}