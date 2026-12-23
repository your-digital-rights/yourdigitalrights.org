import {
  FillInBody,
  FillInTitle,
  SearchBody,
  SearchTitle,
  SendBody,
  SendTitle,
  Title,
  WhyBody,
  WhyTitle,
  YourDataBody,
  YourDataTitle,
} from "./text";
import { Container } from "../Report";

const STEPS = [
  { title: SearchTitle, body: SearchBody },
  { title: FillInTitle, body: FillInBody },
  { title: SendTitle, body: SendBody },
];

const inlineLinks =
  "[&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px] [&_a:hover]:text-brand-hover";

// How it works: the three steps as a numbered report table, then the two
// statements that back the service, side by side.
const HowItWorks = () => {
  return (
    <section id="howItWorks" className="scroll-mt-6 bg-surface py-14 md:py-20">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <h2 className="text-[2rem] font-black leading-[1.08] tracking-[-0.01em] text-brand md:text-[2.5rem]">{Title}</h2>
          <ol className="report-section mt-6">
            {STEPS.map((step, index) => (
              <li key={index} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-rule py-4 first:border-t-0">
                <span aria-hidden="true" className="text-[1.375rem] font-black leading-[1.2] text-brand">
                  {index + 1}
                </span>
                <p className="text-[1.0625rem] leading-relaxed text-ink-2">
                  <strong className="font-bold text-ink">{step.title}</strong> {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-6 lg:col-span-5 lg:col-start-8 lg:grid-cols-1 lg:gap-8">
          <div className="report-section pt-4">
            <h3 className="text-xl font-bold text-ink">{YourDataTitle}</h3>
            <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink-2">{YourDataBody}</p>
          </div>
          <div className="report-section pt-4">
            <h3 className="text-xl font-bold text-ink">{WhyTitle}</h3>
            <p className={`mt-2 text-[1.0625rem] leading-relaxed text-ink-2 ${inlineLinks}`}>{WhyBody}</p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HowItWorks;
