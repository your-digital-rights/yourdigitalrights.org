import { FormattedMessage } from "react-intl";
import { ScissorsIcon } from "lucide-react";
import NewsletterSignupForm from "../NewsletterSignupForm";
import { Container } from "../Report";

// Privacy Alerts signup, set as the tear-off subscription slip of a consumer
// magazine: a white slip with a dashed cut line on the paper, scissors on the
// line, the pitch at left and the form at right.
const Subscribe = () => {
  return (
    <section id="subscribe" className="subscribe bg-paper py-14 md:py-16">
      <Container>
        <div className="relative border-2 border-dashed border-ink-3 bg-surface px-5 pb-8 pt-9 sm:px-8 md:px-10 md:pb-10 md:pt-11">
          <ScissorsIcon
            aria-hidden="true"
            strokeWidth={1.75}
            className="absolute -top-[0.9rem] left-5 size-7 bg-paper px-1 text-ink-3 sm:left-8 md:left-10"
          />
          <div className="grid gap-7 lg:grid-cols-12 lg:gap-6">
            <div className="min-w-0 lg:col-span-6">
              <h2 className="hyphens-auto break-words text-[2rem] font-black leading-[1.08] tracking-[-0.01em] text-brand">
                <FormattedMessage id="subscribe.title" defaultMessage="Get Privacy Alerts" />
              </h2>
              <p className="mt-3 max-w-[56ch] text-[1.0625rem] leading-relaxed text-ink-2">
                <FormattedMessage
                  id="subscribe.alertsOneLiner1"
                  defaultMessage="Our newsletter on protecting your personal data: practical advice, and what to do when something changes."
                />
              </p>
            </div>
            <div className="flex min-w-0 items-end lg:col-span-6 lg:col-start-7">
              <NewsletterSignupForm layout="compact" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
export default Subscribe;
