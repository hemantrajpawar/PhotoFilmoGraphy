import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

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

function TestimonialsPage() {
  const [index, setIndex] = useState(0);
  const preview = approvedTestimonials.length === 0;
  const entries = preview ? previewTestimonials : approvedTestimonials;
  const entry = entries[index];
  const move = (step) => setIndex((i) => (i + step + entries.length) % entries.length);

  return (
    <section className="scene wrap items-center text-center" aria-label="Testimonials">
      <p className="eyebrow">Testimonials</p>
      <h1 className="headline mt-4 text-balance">
        In their <em className="text-primary">own words.</em>
      </h1>
      {entry ? (
        <>
          <div
            aria-hidden="true"
            className="my-[2dvh] md:my-[4dvh] flex items-center gap-6 text-primary"
          >
            <span className="h-px w-16 bg-primary/35" />
            <span className="h-10 font-heading text-7xl">“</span>
            <span className="h-px w-16 bg-primary/35" />
          </div>
          <div aria-live="polite" aria-atomic="true">
            <figure
              key={entry.id}
              className="max-w-4xl motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"
            >
              <blockquote className="text-balance font-heading text-[clamp(1.5rem,min(3.5vw,5dvh),3.4rem)] leading-[1.16]">
                {entry.quote}
              </blockquote>
              <figcaption className="eyebrow mt-[4dvh]">
                {!preview && <span>{entry.clientName} · </span>}
                {entry.eventType}
              </figcaption>
            </figure>
          </div>
          {entries.length > 1 && (
            <div className="mt-[4dvh] flex items-center gap-6">
              <button
                type="button"
                className="control"
                aria-label="Previous testimonial"
                onClick={() => move(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <span className="font-mono text-xs tracking-widest">
                {index + 1} / {entries.length}
              </span>
              <button
                type="button"
                className="control"
                aria-label="Next testimonial"
                onClick={() => move(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          )}
          {preview && (
            <p className="mt-5 text-sm text-muted-foreground">Sample testimonials</p>
          )}
        </>
      ) : (
        <p className="mt-6 text-muted-foreground">Client stories will appear here once approved.</p>
      )}
    </section>
  );
}
