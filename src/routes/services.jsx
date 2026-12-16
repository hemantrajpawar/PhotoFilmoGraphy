import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import TiltFrame from "@/components/site/TiltFrame";

import {
  outsourceService,
  studioServices,
} from "@/lib/servicesData";

// ============================================
// ROUTE CONFIGURATION
// ============================================

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title:
          "Our Services — Feelora Films and Photography",
      },
      {
        name: "description",
        content:
          "Pre-wedding portraits, baby showers and film support for planners and studios.",
      },
    ],
  }),

  component: ServicesPage,
});

const wrap =
  "mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16";

// ============================================
// SERVICE INFORMATION
// ============================================

function Details({ service, number }) {
  const {
    id,
    label,
    occasion,
    discuss,
    enquiry,
  } = service;

  return (
    <div className="min-w-0">

      <p
        className="
          font-mono
          text-xs
          uppercase
          tracking-widest
        "
      >
        {number
          ? `0${number} / Studio`
          : "03 / Outsource"}
      </p>

      <h2
        className="
          mt-3
          font-heading
          text-[clamp(2.3rem,4vw,3.75rem)]
          leading-tight
        "
      >
        {label}
      </h2>

      <p className="mt-4 leading-7 opacity-85">
        {occasion}
      </p>

      <h3 className="mb-3 mt-6 font-medium">
        What we’ll discuss
      </h3>

      <ul
        className="
          list-disc
          space-y-2
          pl-5
          text-sm
          leading-6
        "
      >
        {discuss.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <p
        className="
          my-6
          border-l-2
          border-current
          pl-4
          text-sm
          leading-6
        "
      >
        {enquiry}
      </p>

      {/* Action buttons */}
      <div
        className="
          flex
          flex-wrap
          items-center
          gap-x-6
          gap-y-3
        "
      >
        <FilmLink
          to="whatsapp"
          search={{
            service: id,
            intent: "quote",
          }}
          aria-label={`Get a quote for ${label}`}
          className="
            bg-foreground
            px-6
            py-3
            text-sm
            text-background
            transition-colors
            hover:bg-primary
          "
        >
          Get a quote
        </FilmLink>

        <FilmLink
          to="whatsapp"
          search={{
            service: id,
            intent: "booking",
          }}
          aria-label={`Book ${label}`}
          className="
            py-3
            text-sm
            underline
            underline-offset-4
          "
        >
          Book this service
        </FilmLink>
      </div>
    </div>
  );
}

// ============================================
// SERVICES PAGE
// ============================================

function ServicesPage() {
  return (
    <>
      <div className={wrap}>

        {/* Introduction */}
        <div
          className="
            grid
            gap-5
            py-12
            md:py-16
            lg:grid-cols-2
            lg:items-center
          "
        >
          <h1
            className="
              font-heading
              text-6xl
              md:text-7xl
            "
          >
            Our Services
          </h1>

          <p
            className="
              max-w-xl
              leading-7
              text-foreground/80
            "
          >
            We photograph pre-wedding portraits and
            baby showers. We also work alongside planners
            and studios who need an extra photography
            or film crew.
          </p>
        </div>

        {/* Pre-Wedding and Baby Shower */}
        {studioServices.map((service, i) => {
          const portrait =
            service.id === "pre-wedding";

          return (
            <section
              key={service.id}
              id={service.id}
              className="
                grid
                scroll-mt-24
                items-center
                gap-8
                border-t
                border-border
                py-10
                md:py-16
                lg:grid-cols-2
                lg:gap-16
              "
            >
              {/* Service photograph */}
              <figure
                className={
                  portrait ? "lg:order-last" : ""
                }
              >
                <TiltFrame
                  intensity={3}
                  className={
                    portrait
                      ? "mx-auto max-w-[460px]"
                      : "w-full"
                  }
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    focalPointX={0.5}
                    focalPointY={
                      portrait ? 0.35 : 0.45
                    }
                    className={
                      portrait
                        ? "block aspect-[4/5] w-full"
                        : "block aspect-[4/3] w-full"
                    }
                  />
                </TiltFrame>

                <figcaption
                  className="
                    mt-3
                    text-center
                    text-xs
                    text-muted-foreground
                  "
                >
                  Sample work — {service.label}
                </figcaption>
              </figure>

              {/* Service description */}
              <Details
                service={service}
                number={i + 1}
              />
            </section>
          );
        })}
      </div>

      {/* Photography and film support */}
      <section
        id={outsourceService.id}
        className="
          scroll-mt-24
          bg-secondary
          py-14
          text-secondary-foreground
        "
      >
        <div className={wrap}>
          <div className="max-w-3xl">
            <Details service={outsourceService} />
          </div>
        </div>
      </section>
    </>
  );
}