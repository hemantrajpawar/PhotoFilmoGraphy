import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import TiltFrame from "@/components/site/TiltFrame";

import { outsourceService, studioServices } from "@/lib/servicesData";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title: "Our Services — Feelora Films and Photography",
      },
      {
        name: "description",
        content: "Pre-wedding portraits, baby showers and film support for planners and studios.",
      },
    ],
  }),

  component: ServicesPage,
});

const services = [...studioServices, outsourceService];

function ServicesPage() {
  return (
    <>
      <h1 className="sr-only">Our services</h1>
      {services.map((service, index) => (
        <section key={service.id} id={service.id} className="scene even:bg-card">
          <div className="wrap grid items-center gap-[2dvh] md:grid-cols-2 md:gap-[6vw]">
            <figure className={index % 2 === 0 ? "md:order-last" : ""}>
              <TiltFrame intensity={2} className="w-full">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  focalPointX={0.5}
                  focalPointY={0.35}
                  className="block h-[clamp(6rem,calc(60dvh-19rem),24dvh)] w-full md:h-[66dvh]"
                />
              </TiltFrame>
              <figcaption className="mt-3 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:block">
                Sample work — {service.menuNote}
              </figcaption>
            </figure>
            <div className="max-w-2xl">
              <p className="eyebrow">
                Our services / 0{index + 1} — {service.id === "outsource" ? "Crew" : "Studio"}
              </p>
              <h2 className="headline mt-3 text-balance">{service.label}</h2>
              <p className="mt-[2dvh] text-sm leading-relaxed text-foreground/80 lg:text-base">
                {service.occasion}
              </p>
              <h3 className="mb-2 mt-[2dvh] font-heading text-2xl italic text-primary lg:text-3xl">
                What we’ll discuss
              </h3>
              <ul className="list-disc space-y-1 pl-4 text-sm leading-5 md:leading-relaxed text-foreground/85 marker:text-primary lg:space-y-2">
                {service.discuss.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="compact-detail my-[1.5dvh] md:my-[2.5dvh] border-l border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
                {service.enquiry}
              </p>
              <FilmLink
                to="whatsapp"
                search={{ service: service.id, intent: "quote" }}
                aria-label={`Enquire about ${service.label} on WhatsApp`}
                className="action-link"
              >
                Enquire on WhatsApp
              </FilmLink>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
