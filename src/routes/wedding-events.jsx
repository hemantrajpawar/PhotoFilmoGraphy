import { createFileRoute } from "@tanstack/react-router";
import FilmLink from "@/components/site/FilmLink";
import { wedding } from "@/lib/servicesData";

export const Route = createFileRoute("/wedding-events")({
  head: () => ({
    meta: [
      {
        title: "Wedding Events — Feelora Films and Photography",
      },
    ],
  }),

  component: WeddingEvents,
});

const moments = [
  [
    "Getting ready",
    "The last pin in a veil, a parent at the door and the first time you see each other.",
  ],
  ["The ceremony", "We follow your vows and traditions, keeping an eye on the people watching you."],
  ["The reception", "Family portraits before dinner, then speeches and the dance floor."],
];

function WeddingEvents() {
  return (
    <>
      <section className="scene relative isolate justify-end bg-black text-foreground [clip-path:inset(0)]">
        {/* Fixed background photograph */}
        <img
          src={wedding.image}
          alt={wedding.imageAlt}
          fetchPriority="high"
          className="pointer-events-none fixed inset-x-0 bottom-0 h-[var(--panel)] w-full object-cover motion-reduce:absolute motion-reduce:h-full"
        />

        {/* Cinematic gradient and heading */}
        <div className="relative w-full bg-gradient-to-t from-black/85 to-transparent pt-32">
          <div className="mx-auto max-w-7xl px-6 pb-20 md:px-12">
            <p className="eyebrow">Wedding day photography and film</p>

            <h1 className="mt-3 font-heading text-[clamp(3rem,8vw,7rem)] leading-none">
              Wedding <em className="text-primary">Events</em>
            </h1>
          </div>
        </div>
      </section>

      <section className="scene wrap">
        <h2 className="headline">
          Your wedding <em className="text-primary">day.</em>
        </h2>
        <p className="compact-detail mt-3 max-w-2xl text-sm leading-relaxed text-foreground/80 md:text-base">
          {wedding.occasion}
        </p>
        <ol className="my-[2dvh] md:my-[4dvh] grid gap-[1dvh] md:grid-cols-3 md:gap-[3vw]">
          {moments.map(([title, text], i) => (
            <li key={title} className="border-t pt-[1.25dvh] md:pt-[2dvh]">
              <h3 className="flex items-center gap-4 font-heading text-2xl leading-none md:text-4xl">
                <span className="eyebrow">0{i + 1}</span>
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75 md:text-base">{text}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-end justify-between gap-2 border-t pt-[2dvh] md:pt-[3dvh]">
          <div>
            <h2 className="font-heading text-3xl italic text-primary md:text-4xl">
              Tell us about your day
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground/80">{wedding.enquiry}</p>
          </div>
          <FilmLink
            to="whatsapp"
            search={{ service: wedding.id, intent: "booking" }}
            className="action-link"
          >
            Check availability
          </FilmLink>
        </div>
      </section>
    </>
  );
}
