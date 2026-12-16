import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

import ParallaxImage from "@/components/site/ParallaxImage";
import TiltFrame from "@/components/site/TiltFrame";
import { siteConfig } from "@/lib/siteConfig";

// Editing desk photograph
const STUDIO_IMAGE = "/images/847a5dfd48d3afdc50e8a229852981d5_generated_image.png";

// Studio approach
const APPROACH = [
  {
    title: "We give people space.",
    body: "The frames that last are rarely the arranged ones. We keep the camera close, direct lightly, and leave room for the day to be itself.",
  },
  {
    title: "We plan before we shoot.",
    body: "We walk through the timings, the rooms and the guest list with you before the day.",
  },
  {
    title: "We edit slowly, together.",
    body: "We match the colours in your photographs and film, down to the last petal.",
  },
];

// Route configuration
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Us — Feelora Films and Photography",
      },
      {
        name: "description",
        content:
          "Feelora is an independent studio for weddings, pre-wedding portraits and family celebrations, working on location with a small crew per event.",
      },
    ],
  }),

  component: AboutPage,
});

function AboutPage() {
  const { founder } = siteConfig;
  return (
    <>
      <section className="scene wrap gap-[3dvh]">
        <div className="grid items-center gap-5 md:grid-cols-[.9fr_1.1fr] md:gap-[6vw]">
          <div>
            <p className="eyebrow">About us</p>
            <h1 className="headline mt-4 max-w-lg text-balance">
              A studio built around the <em className="text-primary">second look.</em>
            </h1>
          </div>
          <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-foreground/80 lg:text-base">
            <p>
              Feelora pairs a photographer and a filmmaker for weddings, pre-wedding portraits and family
              celebrations.
            </p>
            <p>
              We arrive early to see how the light falls in a family home, a borrowed hall or on a
              hillside. Then we follow the day, including the parts nobody planned.
            </p>
            <p>We travel wherever the day takes us.</p>
          </div>
        </div>
        <figure className="relative">
          <ParallaxImage
            src={STUDIO_IMAGE}
            alt="Film camera and photography equipment on an editing desk"
            className="h-[clamp(9rem,calc(78dvh-23rem),36dvh)] w-full md:h-[45dvh]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/70 p-5 md:p-10">
            <p className="eyebrow">Behind the scenes</p>
            <h2 className="mt-2 font-heading text-3xl leading-none md:text-5xl">
              Where every story <em>comes together.</em>
            </h2>
          </figcaption>
        </figure>
      </section>
      <section className="scene bg-card">
        <div className="wrap grid items-center gap-[3dvh] md:grid-cols-[.85fr_1.15fr] md:gap-[7vw]">
          <TiltFrame className="compact-detail w-full" intensity={3}>
            <Image
              src={founder.portrait}
              alt={founder.portraitAlt}
              focalPointX={0.5}
              focalPointY={0.35}
              className="block h-[clamp(7rem,calc(65dvh-22rem),22dvh)] w-full md:h-[68dvh]"
            />
          </TiltFrame>
          <div>
            <h2 className="headline">
              How we <em className="text-primary">work.</em>
            </h2>
            <ol className="mt-4 divide-y divide-border border-y">
              {APPROACH.map(({ title, body }, i) => (
                <li
                  key={title}
                  className="grid grid-cols-[auto_1fr] gap-4 py-[1.6dvh] max-md:last:pr-14 md:py-[2dvh]"
                >
                  <span className="eyebrow pt-2">0{i + 1}</span>
                  <div>
                    <h3 className="font-heading text-2xl leading-tight lg:text-3xl">{title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground/75 lg:text-base">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      {!founder.isDraft && (
        <section className="scene wrap">
          <p className="eyebrow">{founder.role}</p>
          <h2 className="headline mt-4">{founder.name}</h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-foreground/80">{founder.biography}</p>
        </section>
      )}
    </>
  );
}
