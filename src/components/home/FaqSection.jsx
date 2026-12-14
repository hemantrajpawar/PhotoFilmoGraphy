import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Reveal from "@/components/site/Reveal";

const ITEMS = [
  {
    q: "How do we start a booking?",
    a: "Send the form on the contact page with your date and venue. We reply with availability and a short list of questions, then prepare a quote around what you actually need.",
  },
  {
    q: "Studio or outsource — which do I need?",
    a: "Studio services are for couples and families booking us directly. Outsource is for planners, photographers and production teams who need another photographer or a film crew on their shoot.",
  },
  {
    q: "Can we share references?",
    a: "Yes. Send a mood board, a film still, or a link to work you love. We use it to agree on the mood, the framing and the edit well before the day.",
  },
  {
    q: "Do you cover more than one event?",
    a: "Often. A wedding with a pre-wedding session, or a mehndi followed by a reception, is quoted together so one crew covers the whole run.",
  },
  {
    q: "How are quotes prepared?",
    a: "Quotes follow the coverage you need — days, locations, hours, and whether film is included. Prices, delivery dates and availability are confirmed during the enquiry, since every event is different.",
  },
];

export default function FaqSection() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-20 md:px-8 md:pb-24 lg:px-12">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow">04 — Questions</p>
          <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3rem)] leading-[1.02] tracking-[-0.02em]">
            Before you write to us.
          </h2>
        </div>
        <div className="md:col-span-8">
          <Reveal>
            <Accordion type="single" collapsible className="border-t border-border">
              {ITEMS.map((item, index) => (
                <AccordionItem key={item.q} value={`faq-${index}`} className="border-b border-border">
                  <AccordionTrigger className="py-5 text-left font-heading text-lg leading-tight hover:no-underline data-[state=open]:text-primary md:text-xl">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-6 pr-6 text-sm leading-relaxed text-foreground/70">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}