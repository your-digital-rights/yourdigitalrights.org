import { FormattedMessage } from "react-intl";
import { heroUrlAnchor } from "../../utils/urlAnchors";
import { Container, ReportSection } from "../Report";

const IMPACT = [
  {
    number: <FormattedMessage id="about.stat1Number" defaultMessage="410,000+" />,
    text: <FormattedMessage id="about.stat1Text" defaultMessage="Data requests submitted to organizations worldwide" />,
  },
  {
    number: <FormattedMessage id="about.stat2Number" defaultMessage="1,800+" />,
    text: <FormattedMessage id="about.stat2Text" defaultMessage="Complaints filed with regulators" />,
  },
  {
    number: <FormattedMessage id="about.stat3Number" defaultMessage="41,000+" />,
    text: <FormattedMessage id="about.stat3Text" defaultMessage="Companies in our database" />,
  },
  {
    number: <FormattedMessage id="about.stat4Number" defaultMessage="1,000+" />,
    text: <FormattedMessage id="about.stat4Text" defaultMessage="Data brokers tracked through DataBrokersWatch.org" />,
  },
];

// Home page head: the slogan, what the service does, the search box, and the
// service's record set as a report table beside it.
const Hero = ({ children }) => {
  return (
    <section id={heroUrlAnchor} className="pb-12 pt-10 md:pb-16 md:pt-14">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-7">
          <p
            id="hero-heading"
            className="text-[2.75rem] font-black leading-none tracking-[-0.02em] text-brand md:text-[4rem]"
          >
            <FormattedMessage id="hero.heading" defaultMessage="Own Your Data" />
          </p>
          <h1 className="mt-4 max-w-[30ch] text-[1.5rem] font-bold leading-[1.2] text-ink md:text-[1.75rem]">
            <FormattedMessage
              id="hero.headerText"
              defaultMessage="Get organizations to delete your account or provide a copy of your personal information."
            />
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg text-ink-2">
            <FormattedMessage
              id="hero.intro"
              defaultMessage="Many organizations collect and sell your personal data, often without your consent. Use this free service to send them a data deletion or access request. Start by searching for an organization below."
            />
          </p>
          {children && <div className="mt-7 max-w-[40rem]">{children}</div>}
        </div>
        <ReportSection
          className="self-start lg:col-span-4 lg:col-start-9"
          title={<FormattedMessage id="about.impactTitle" defaultMessage="Real-World Impact" />}
        >
          <dl>
            {IMPACT.map((item, index) => (
              <div key={index} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-t border-rule py-3">
                <dt className="text-[1.375rem] font-black leading-none text-brand">{item.number}</dt>
                <dd className="text-[0.9375rem] leading-snug text-ink-2">{item.text}</dd>
              </div>
            ))}
          </dl>
        </ReportSection>
      </Container>
    </section>
  );
};
export default Hero;
