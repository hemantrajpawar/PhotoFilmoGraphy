import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "@/components/site/Reveal";

const ITEMS = [
  {
    q: "How do we start a booking?",
    a: "Send your date and venue on WhatsApp. We’ll check availability and ask about the coverage you need before quoting.",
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
    <section className="scene wrap">
      <div className="grid gap-5 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <p className="eyebrow">04 — Questions</p>
          <h2 className="headline mt-4">
            Before you <em className="text-primary">write to us.</em>
          </h2>
        </div>
        <div className="md:col-span-8">
          <Reveal>
            <Accordion type="single" defaultValue="faq-0" collapsible className="border-t border-border">
              {ITEMS.map((item, index) => (
                <AccordionItem key={item.q} value={`faq-${index}`} className="border-b border-border">
                  <AccordionTrigger className="py-[1.4dvh] md:py-[2dvh] text-left font-heading text-xl leading-tight hover:no-underline data-[state=open]:text-primary md:text-[clamp(1.5rem,3.5dvh,2.25rem)]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-6 pr-6 text-sm leading-relaxed text-foreground/80">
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
