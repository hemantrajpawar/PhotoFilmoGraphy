import { createFileRoute } from "@tanstack/react-router";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import { approvedTestimonials, previewTestimonials } from "@/lib/testimonialsData";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Feelora Films and Photography" },
      {
        name: "description",
        content:
          "Client words about working with the Feelora studio — published only once each client has approved them.",
      },
    ],
  }),
  component: TestimonialsPage,
});

function Quote({ entry, sample }) {
  return (
    <blockquote className="grid gap-5 py-10 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {entry.eventType}
        </p>
      </div>
      <div className="md:col-span-9">
        <p className="max-w-3xl font-heading text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.3] tracking-[-0.01em]">
          “{entry.quote}”
        </p>
        <footer className="mt-5 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>{entry.clientName}</span>
          <span aria-hidden="true" className="h-px w-8 bg-border" />
          {sample ? <span className="text-primary">Preview content</span> : <span>{entry.eventType}</span>}
        </footer>
      </div>
    </blockquote>
  );
}

function TestimonialsPage() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-20 pt-14 md:px-8 md:pt-20 lg:px-12">
      <p className="eyebrow">Testimonials</p>
      <h1 className="mt-5 max-w-3xl font-heading text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98] tracking-[-0.02em]">
        What clients say, <span className="italic">in their own words.</span>
      </h1>

      {approvedTestimonials.length === 0 && (
        <div className="mt-10 border border-dashed border-border p-8 md:p-12">
          <p className="font-heading text-2xl leading-tight md:text-3xl">
            Client words, once they're approved.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/70">
            The studio hasn't published any testimonials yet. Quotes only appear here after the
            client has read and agreed to them — so for now this page is waiting, and the enquiry
            form is the fastest way to ask us anything directly.
          </p>
          <FilmLink
            to="/contact"
            search={{ intent: "quote" }}
            className="mt-7 inline-block bg-foreground px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-background transition-colors hover:bg-primary"
          >
            Get a Quote
          </FilmLink>
        </div>
      )}

      {approvedTestimonials.length > 0 && (
        <div className="mt-12 divide-y divide-border border-y border-border">
          {approvedTestimonials.map((entry) => (
            <Quote key={entry.id} entry={entry} />
          ))}
        </div>
      )}

      {previewTestimonials.length > 0 && (
        <Reveal className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
              Preview content — sample quotes, not real clients
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Replace before publishing
            </p>
          </div>
          <div className="divide-y divide-border">
            {previewTestimonials.map((entry) => (
              <Quote key={entry.id} entry={entry} sample />
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}