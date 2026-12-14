import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import TiltFrame from "@/components/site/TiltFrame";
import { studioServices } from "@/lib/servicesData";

function ServiceStory({ service, eyebrow, imageBox, textBox, portrait }) {
  return (
    <div className="grid items-center gap-6 md:grid-cols-12 md:gap-8">
      <Reveal className={imageBox}>
        <TiltFrame className="w-full" intensity={6}>
          <Image
            src={service.image}
            alt={service.imageAlt}
            className={portrait ? "aspect-[3/4] w-full" : "aspect-[16/10] w-full"}
          />
        </TiltFrame>
      </Reveal>
      <div className={textBox}>
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="mt-3 font-heading text-[clamp(1.8rem,3.2vw,2.7rem)] leading-none tracking-[-0.01em]">
          {service.label}
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground/70">{service.short}</p>
        <FilmLink
          to="/services"
          hash={service.id}
          className="link-underline mt-5 inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-primary"
        >
          {service.label}
        </FilmLink>
      </div>
    </div>
  );
}

export default function ServicesPreview() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-24 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
        <div>
          <p className="eyebrow">01 — Our Services</p>
          <h2 className="mt-4 max-w-xl font-heading text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.02] tracking-[-0.02em]">
            Three ways we photograph a day.
          </h2>
        </div>
        <FilmLink
          to="/services"
          className="link-underline font-mono text-[10px] uppercase tracking-[0.22em] text-primary"
        >
          All services
        </FilmLink>
      </div>

      <div className="mt-12 space-y-16 md:space-y-24">
        <ServiceStory
          service={studioServices[0]}
          eyebrow="Wedding events"
          imageBox="md:col-span-8"
          textBox="md:col-span-4 md:pl-6"
        />
        <ServiceStory
          service={studioServices[1]}
          eyebrow="Pre-wedding"
          imageBox="md:col-start-9 md:col-span-4"
          textBox="md:col-start-1 md:col-span-6 md:self-center"
          portrait
        />
        <ServiceStory
          service={studioServices[2]}
          eyebrow="Baby shower"
          imageBox="md:col-start-3 md:col-span-7"
          textBox="md:col-start-10 md:col-span-3"
        />
      </div>
    </section>
  );
}