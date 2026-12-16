import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { galleryImages } from "@/lib/galleryData";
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

const moment = galleryImages.find((image) => image.id === "rings");

export default function WhyUs() {
  return (
    <section className="scene bg-card">
      <div className="wrap grid items-center gap-4 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <p className="eyebrow">02 — The approach</p>
          <h2 className="mt-4 max-w-lg font-heading text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] tracking-[-0.02em]">
            Working <em className="text-primary">with us.</em>
          </h2>

          <Accordion type="single" defaultValue="0" collapsible className="mt-[3dvh] border-t">
            {POINTS.map((point, index) => (
              <AccordionItem key={point.title} value={String(index)}>
                <AccordionTrigger className="gap-3 py-[1.45dvh] md:py-[1.8dvh] font-heading text-xl leading-tight hover:text-primary hover:no-underline md:text-2xl data-[state=open]:text-primary">
                  <span>
                    <span className="mr-4 align-middle font-mono text-[10px] tracking-wider text-primary">
                      0{index + 1}
                    </span>
                    {point.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="max-w-lg pl-8 text-sm leading-relaxed text-foreground/75">
                  {point.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="compact-detail md:col-span-6 md:pl-4">
          <Reveal>
            <img
              src={moment.src}
              alt={moment.alt}
              loading="lazy"
              className="h-[clamp(5rem,calc(66dvh-22rem),24dvh)] w-full object-cover md:h-[65dvh]"
            />
          </Reveal>
          <p className="mt-3 hidden font-mono md:block text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            The exchange of rings — a moment in close-up
          </p>
        </div>
      </div>
    </section>
  );
}
