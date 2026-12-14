import ParallaxImage from "@/components/site/ParallaxImage";
import Reveal from "@/components/site/Reveal";

const POINTS = [
  {
    title: "We plan the shoot together.",
    body: "Before the day, we sit with you and your families to map the rooms, the light, and the moments that matter, so nothing is improvised on the day.",
  },
  {
    title: "Gentle direction, if you want it.",
    body: "Most people are not used to being photographed. We give small, specific cues, then step back and let you forget the camera is there.",
  },
  {
    title: "We watch for the in-between.",
    body: "A grandmother fixing a veil, a friend laughing in the doorway — the frames you did not know to ask for are usually the ones you keep.",
  },
  {
    title: "Photos and film, edited as one set.",
    body: "Stills and footage are graded together, so the album and the film feel like the same evening rather than two separate jobs.",
  },
];

const IMAGE =
  "/images/cea0db9d9e45cf9a31ea5da75f7fcddb_generated_image.png";

export default function WhyUs() {
  return (
    <section className="border-y border-border bg-secondary/50">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 md:grid-cols-12 md:gap-10 md:px-8 md:py-24 lg:px-12">
        <div className="md:col-span-6">
          <p className="eyebrow">02 — Working together</p>
          <h2 className="mt-4 max-w-lg font-heading text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] tracking-[-0.02em]">
            What it feels like to work with us.
          </h2>

          <ul className="mt-10 space-y-7">
            {POINTS.map((point, index) => (
              <li key={point.title} className="grid grid-cols-[auto_1fr] gap-5 border-t border-border pt-5">
                <span className="pt-1 font-mono text-[10px] tracking-[0.18em] text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-heading text-xl leading-tight md:text-[22px]">{point.title}</p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-foreground/70">
                    {point.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-6 md:pl-4">
          <Reveal>
            <ParallaxImage
              src={IMAGE}
              alt="Sample photograph: a photographer adjusting a camera on a tripod at a venue, guests blurred behind"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Behind the scenes — setting up before the guests arrive
          </p>
        </div>
      </div>
    </section>
  );
}