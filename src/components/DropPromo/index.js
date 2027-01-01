import { useIntl } from "react-intl";
import { Button } from "@/components/ui/button";
import { Container } from "../Report";
import tracking from "../../utils/tracking";

// Digital Rite of Passage (DROP, drop.family) is another Conscious Digital
// project. DROP is English only, so these surfaces render for the English
// locale alone, and their copy is plain English rather than Crowdin strings:
// there is nothing for translators to do while no other locale shows them.
export const DROP_URL = "https://drop.family/";

export const dropHref = (placement) =>
  `${DROP_URL}?mtm_campaign=ydr&mtm_source=yourdigitalrights&mtm_medium=${placement}`;

export const useShowDrop = () => useIntl().locale === "en";

// The thank-you page section, between the donation line and Privacy Alerts.
export default function DropPromo() {
  if (!useShowDrop()) return null;

  return (
    <section id="DropPromo" aria-labelledby="DropPromoTitle" className="pb-14 md:pb-20">
      <Container>
        <div className="report-section">
          <p className="report-title">New from Conscious Digital</p>
        </div>
        <div className="mt-3 grid border border-rule bg-surface md:mt-4 md:grid-cols-12 md:gap-6">
          <div className="flex items-end justify-center gap-1.5 bg-[#fbf3e3] px-4 pb-[18px] pt-6 md:col-span-5 md:min-h-[280px] md:gap-2 md:px-6 md:pb-7 md:pt-9">
            <img
              src="/images/drop/parent-sitting.webp"
              alt=""
              width={367}
              height={420}
              loading="lazy"
              className="h-[150px] w-auto md:h-[210px]"
            />
            <img
              src="/images/drop/child-sitting.webp"
              alt=""
              width={341}
              height={420}
              loading="lazy"
              className="h-[120px] w-auto md:h-[168px]"
            />
          </div>
          <div className="flex flex-col justify-center px-5 pb-7 pt-6 md:col-span-7 md:py-10 md:pl-4 md:pr-12">
            <p className="text-[0.9375rem] font-bold text-ink-3">For parents</p>
            <h2
              id="DropPromoTitle"
              className="mt-1 text-[1.875rem] font-black leading-[1.08] tracking-[-0.01em] text-ink md:mt-1.5 md:text-[2.25rem]"
            >
              How to guide kids into digital life
            </h2>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-ink-2 md:mt-3.5 md:text-[1.1875rem]">
              A practical method for guiding your child into digital life, step by step, through a
              series of conversations.
            </p>
            <div className="mt-6 flex flex-col gap-3 md:mt-7 md:flex-row md:items-center md:gap-5">
              <Button asChild className="w-full md:w-auto">
                <a
                  href={dropHref("thankyou")}
                  target="_blank"
                  rel="noopener"
                  onClick={() => tracking.trackDrop("Thank You Component")}
                >
                  Read the guide
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[18px]"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </Button>
              <span className="text-center text-[0.9375rem] text-ink-3 md:text-left">
                Free to read online at drop.family
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
