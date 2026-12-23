import Text, { Title } from "./text";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "../Report";

const bodyLinks =
  "[&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px] [&_a:hover]:text-brand-hover";

function ItemBody({ body }) {
  return (
    <div className={`flex flex-col gap-4 text-[1.0625rem] leading-relaxed text-ink-2 ${bodyLinks}`}>
      {body.map((text, index) => (
        <div key={index}>
          <div>{text.item || text}</div>
          {text.subItems && (
            <ul className="mt-3 list-disc space-y-1.5 pl-6">
              {text.subItems.map((subItemText, subIndex) => (
                <li key={subIndex}>{subItemText}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

// Frequently asked questions: one question open at a time, ruled like the rest
// of the report.
const FAQ = () => {
  return (
    <section id="faq" className="scroll-mt-6 py-14 md:py-20">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <h2 className="text-[2rem] font-black leading-[1.08] tracking-[-0.01em] text-brand md:text-[2.5rem] lg:col-span-4">
          {Title}
        </h2>
        <Accordion type="single" collapsible className="report-section lg:col-span-8">
          {Text.map(({ heading, body }, index) => (
            <AccordionItem key={index} value={`panel${index}`}>
              <AccordionTrigger id={`faq-${index}`}>{heading}</AccordionTrigger>
              <AccordionContent>
                <ItemBody body={body} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};

export default FAQ;
