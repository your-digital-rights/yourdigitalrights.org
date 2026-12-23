import { FormattedMessage } from "react-intl";
import NewsletterSignupForm from "../NewsletterSignupForm";
import { Container } from "../Report";

// Privacy Alerts signup band. Brand blue field, white type, the form at right.
const Subscribe = () => {
  return (
    <section id="subscribe" className="subscribe on-brand bg-brand py-14 text-brand-on md:py-16">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <h2 className="text-[2rem] font-black leading-[1.08] tracking-[-0.01em]">
            <FormattedMessage id="subscribe.title" defaultMessage="Subscribe To Privacy Alerts!" />
          </h2>
          <p className="mt-3 max-w-[56ch] text-[1.0625rem] text-brand-on-soft">
            <FormattedMessage
              id="subscribe.alertsOneLiner1"
              defaultMessage="Stay ahead of online threats and take control of your personal data with Privacy Alerts! Our newsletter provides the latest expert advice, tips, and tricks to safeguard your privacy in the digital world. Subscribe now to stay informed and empowered!"
            />
          </p>
        </div>
        <div className="flex items-end lg:col-span-6 lg:col-start-7">
          <NewsletterSignupForm layout="compact" tone="inverted" />
        </div>
      </Container>
    </section>
  );
};
export default Subscribe;
