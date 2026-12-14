import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import TiltFrame from "@/components/site/TiltFrame";
import { outsourceService, studioServices } from "@/lib/servicesData";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — Feelora Films and Photography" },
      {
        name: "description",
        content:
          "Wedding events, pre-wedding sessions and baby showers photographed by Feelora, plus photography and film support for planners, studios and production teams.",
      },
    ],
  }),
  component: ServicesPage,
});

function Discuss({ service, dark = false }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-6">
      <FilmLink
        to="/contact"
        search={{ service: service.id, intent: "quote" }}
        className={
          dark
            ? "border border-background px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-background transition-colors hover:bg-background hover:text-foreground"
            : "bg-foreground px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-background transition-colors hover:bg-primary"
        }
      >
        Discuss this service
      </FilmLink>
      <FilmLink
        to="/contact"
        search={{ service: service.id, intent: "booking" }}
        className={`link-underline font-mono text-[10px] uppercase tracking-[0.22em] ${
          dark ? "text-background/70" : "text-foreground/70"
        }`}
      >
        Book this service
      </FilmLink>
    </div>
  );
}

function DiscussList({ service }) {
  return (
    <ul className="mt-3 space-y-2.5 text-sm text-foreground/70">
      {service.discuss.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FeaturedWedding({ service }) {
  return (
    <section id={service.id} className="scroll-mt-24">
      <Reveal>
        <TiltFrame className="w-full" intensity={5}>
          <Image
            src={service.image}
            alt={service.imageAlt}
            className="aspect-[16/11] w-full md:aspect-[16/8]"
            focalPointX={0.5}
            focalPointY={0.45}
          />
        </TiltFrame>
      </Reveal>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        Sample work — wedding reception
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <p className="eyebrow">01 — Studio</p>
          <h2 className="mt-3 font-heading text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.0] tracking-[-0.02em]">
            {service.label}
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-foreground/75">
            {service.occasion}
          </p>
          <p className="mt-6 max-w-lg border-l border-border pl-4 text-sm italic text-foreground/60">
            {service.enquiry}
          </p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <p className="eyebrow">What you can discuss</p>
          <DiscussList service={service} />
          <Discuss service={service} />
        </div>
      </div>
    </section>
  );
}

function ServiceSection({ service, index, reverse }) {
  return (
    <section id={service.id} className="scroll-mt-24 border-t border-border pt-12 md:pt-16">
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <div className={reverse ? "md:col-span-6 md:order-2" : "md:col-span-7"}>
          <Reveal>
            <TiltFrame className="w-full" intensity={6}>
              <Image
                src={service.image}
                alt={service.imageAlt}
                className={reverse ? "aspect-[4/5] w-full" : "aspect-[16/10] w-full"}
                focalPointX={0.5}
                focalPointY={0.4}
              />
            </TiltFrame>
          </Reveal>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Sample work — {service.label.toLowerCase()}
          </p>
        </div>
        <div
          className={
            reverse ? "md:col-span-5 md:order-1 md:self-center" : "md:col-span-5 md:self-center"
          }
        >
          <p className="eyebrow">{String(index + 1).padStart(2, "0")} — Studio</p>
          <h2 className="mt-3 font-heading text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.02em]">
            {service.label}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground/75">{service.occasion}</p>
          <p className="eyebrow mt-8">What you can discuss</p>
          <DiscussList service={service} />
          <Discuss service={service} />
        </div>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pb-12 pt-14 md:px-8 md:pb-16 md:pt-20 lg:px-12">
        <p className="eyebrow">Our Services</p>
        <h1 className="mt-5 max-w-3xl font-heading text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98] tracking-[-0.02em]">
          Photographs and film, made <span className="italic">where the day happens.</span>
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/70">
          Three studio services for couples and families, and a crew for teams who need
          photography or film support. Every enquiry looks different, so pick the one closest to
          your event — or tell us what you're planning and we'll tell you how we'd cover it.
        </p>
      </section>

      <div className="mx-auto max-w-[1600px] space-y-16 px-5 md:space-y-20 md:px-8 lg:px-12">
        <FeaturedWedding service={studioServices[0]} />
        <ServiceSection service={studioServices[1]} index={1} reverse />
        <ServiceSection service={studioServices[2]} index={2} />
      </div>

      <section id={outsourceService.id} className="on-dark mt-16 scroll-mt-24 bg-foreground text-background md:mt-20">
        <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-20 lg:px-12">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-background/50">
                Outsource
              </p>
              <h2 className="mt-4 font-heading text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">
                {outsourceService.label}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-background/70">
                {outsourceService.occasion}
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-background/50">
                Planners, photographers, decorators and production teams all enquire here. Tell us
                what you need covered and who the work is for.
              </p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-background/45">
                What you can discuss
              </p>
              <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
                {outsourceService.discuss.map((item, index) => (
                  <li key={item} className="flex gap-5 py-4">
                    <span className="font-mono text-[10px] text-background/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-background/80">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm italic text-background/55">{outsourceService.enquiry}</p>
              <Discuss service={outsourceService} dark />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}