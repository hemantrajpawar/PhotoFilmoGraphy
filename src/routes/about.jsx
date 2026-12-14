import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import FilmLink from "@/components/site/FilmLink";
import Reveal from "@/components/site/Reveal";
import ParallaxImage from "@/components/site/ParallaxImage";
import TiltFrame from "@/components/site/TiltFrame";
import { siteConfig } from "@/lib/siteConfig";

const STUDIO_IMAGE =
  "/images/847a5dfd48d3afdc50e8a229852981d5_generated_image.png";

const APPROACH = [
  {
    title: "We photograph people, not poses.",
    body: "The frames that last are rarely the arranged ones. We keep the camera close, direct lightly, and leave room for the day to be itself.",
  },
  {
    title: "We plan before we shoot.",
    body: "Rooms, light, timings, who is coming and who might not make it — all of it gets discussed in advance, so the day runs without us interrupting it.",
  },
  {
    title: "We edit slowly, together.",
    body: "Stills and film are graded as one set. You see the work once it is finished, not in a hurry.",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Feelora Films and Photography" },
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
      <section className="mx-auto max-w-[1600px] px-5 pb-14 pt-14 md:px-8 md:pb-16 md:pt-20 lg:px-12">
        <p className="eyebrow">About Us</p>
        <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98] tracking-[-0.02em]">
          A studio built around the <span className="italic">second look.</span>
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="text-base leading-relaxed text-foreground/80">
              Feelora is an independent photography and film studio for weddings, pre-wedding
              portraits and family celebrations. A small crew per event — one on stills, one on
              film, and a second pair of hands when the room is full.
            </p>
          </div>
          <div className="space-y-5 text-sm leading-relaxed text-foreground/70 md:col-span-6 md:col-start-7">
            <p>
              Most of our work happens away from the studio: a family home, a borrowed hall, a
              hillside at six in the evening. We turn up early, learn the room, and photograph the
              day as it actually runs — including the parts nobody planned.
            </p>
            <p>
              The crew travels wherever the work is. Tell us the date and the place, and we will
              tell you honestly whether we are the right studio for it.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12">
        <Reveal>
          <ParallaxImage
            src={STUDIO_IMAGE}
            alt="Sample photograph: strips of 35mm film, a contact sheet and a film camera on an editing table"
            className="aspect-[16/10] w-full md:aspect-[16/7]"
          />
        </Reveal>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Sample image — the editing table, where every shoot ends up
        </p>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-20 lg:px-12">
        <div className="grid gap-10 border-t border-border pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">How we approach a shoot</p>
          </div>
          <div className="md:col-span-8">
            <div className="space-y-8">
              {APPROACH.map((item, index) => (
                <div key={item.title} className="grid gap-3 md:grid-cols-12">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-primary md:col-span-2">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div className="md:col-span-10">
                    <h2 className="font-heading text-xl leading-tight md:text-2xl">{item.title}</h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-foreground/70">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 md:grid-cols-12 md:px-8 md:py-20 lg:px-12">
          <div className="md:col-span-5">
            <TiltFrame className="w-full" intensity={6}>
              <Image
                src={founder.portrait}
                alt={founder.portraitAlt}
                className="aspect-[4/5] w-full"
                focalPointX={0.5}
                focalPointY={0.35}
              />
            </TiltFrame>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Placeholder portrait — not the founder
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:self-center">
            <p className="eyebrow">The founder</p>
            <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3rem)] leading-none">
              {founder.name}
            </h2>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              {founder.role}
            </p>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-foreground/75">
              {founder.biography}
            </p>
            {founder.isDraft && (
              <p className="mt-6 border-l-2 border-primary pl-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-primary">
                Draft profile. The name, role, note and portrait here are placeholders — replace
                them with the founder's own words before publishing.
              </p>
            )}
            <FilmLink
              to="/contact"
              search={{ intent: "quote" }}
              className="link-underline mt-8 inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-foreground"
            >
              Talk to the studio
            </FilmLink>
          </div>
        </div>
      </section>
    </>
  );
}