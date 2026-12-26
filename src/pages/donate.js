import { useIntl, FormattedMessage } from "react-intl";
import { ExternalLinkIcon } from "lucide-react";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { NextSeo } from 'next-seo';
import { generateCanonical, generateLangLinks } from "../utils/langUtils";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Container, PageHead } from "../components/Report";

const sectionHeading = "text-[2rem] font-black leading-[1.08] tracking-[-0.01em] text-brand md:text-[2.25rem]";
const body = "text-[1.0625rem] leading-relaxed text-ink-2";
const inlineLinks =
  "[&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px] [&_a:hover]:text-brand-hover";

const REASONS = [
  {
    title: <FormattedMessage id="donate.whyDonate.privacy.title" defaultMessage="Privacy-first, always" />,
    text: <FormattedMessage id="donate.whyDonate.privacy.description" defaultMessage="No ads. No tracking. No profit motives." />,
  },
  {
    title: <FormattedMessage id="donate.whyDonate.transparent.title" defaultMessage="Open and transparent" />,
    text: <FormattedMessage id="donate.whyDonate.transparent.description" defaultMessage="All our code and data are public. You can review our work at any time." />,
  },
  {
    title: <FormattedMessage id="donate.whyDonate.impact.title" defaultMessage="Proven impact" />,
    text: (
      <FormattedMessage
        id="donate.whyDonate.impact.description"
        defaultMessage="With your help, we've supported 400,000+ privacy requests, 1,800+ regulatory complaints, and reached <strong>4+ billion individuals</strong> across supported jurisdictions."
        values={{
          strong: chunks => <strong className="font-bold text-ink">{chunks}</strong>
        }}
      />
    ),
  },
  {
    title: <FormattedMessage id="donate.whyDonate.change.title" defaultMessage="Real-world change" />,
    text: <FormattedMessage id="donate.whyDonate.change.description" defaultMessage="Every donation helps hold data brokers, tech giants and other organizations accountable." />,
  },
];

const WAYS = [
  {
    href: "https://opencollective.com/consciousdigital",
    variant: "donate",
    title: <FormattedMessage id="donate.waysToGive.openCollective.title" defaultMessage="Open Collective" />,
    text: <FormattedMessage id="donate.waysToGive.openCollective.description" defaultMessage="Supports one-time or recurring donations. Ideal for individuals, foundations, or companies. Funds go to Conscious Digital, our parent nonprofit." />,
    button: <FormattedMessage id="donate.waysToGive.openCollective.button" defaultMessage="Donate" />,
  },
  {
    href: "https://github.com/sponsors/your-digital-rights",
    variant: "outline",
    title: <FormattedMessage id="donate.waysToGive.github.title" defaultMessage="GitHub Sponsors" />,
    text: <FormattedMessage id="donate.waysToGive.github.description" defaultMessage="Direct support for our developers and infrastructure. Easy for GitHub users." />,
    button: <FormattedMessage id="donate.waysToGive.github.button" defaultMessage="Sponsor" />,
  },
  {
    href: "https://liberapay.com/YourDigitalRights.org/",
    variant: "outline",
    title: <FormattedMessage id="donate.waysToGive.liberapay.title" defaultMessage="Liberapay" />,
    text: <FormattedMessage id="donate.waysToGive.liberapay.description" defaultMessage="A community-driven platform for weekly or monthly giving." />,
    button: <FormattedMessage id="donate.waysToGive.liberapay.button" defaultMessage="Support" />,
  },
];

export default function DonatePage() {
  const intl = useIntl();
  const router = useRouter();
  const Description = intl.formatMessage({id: "donate.description", defaultMessage: "Help us protect online privacy for everyone. Your donation helps ensure our long-term financial stability and independence."});
  const BaseURL = "/donate";

  return (
    <>
      <NextSeo
        title={intl.formatMessage({id: "donate.title", defaultMessage: "Support Our Mission"})}
        canonical={generateCanonical(BaseURL, router.locale)}
        description={Description}
        openGraph={{
          description: Description,
        }}
        languageAlternates={generateLangLinks(BaseURL)}
      />
      <Nav/>

      <main>
        <PageHead
          title={<FormattedMessage id="donate.hero.title" defaultMessage="Support Our Mission" />}
          lead={<FormattedMessage id="donate.hero.subtitle" defaultMessage="Help us protect online privacy for everyone. Your donation helps ensure our long-term financial stability and independence." />}
        />

        <Container className="grid gap-12 pb-16 md:pb-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <div className={`max-w-[65ch] space-y-4 ${body}`}>
              <p>
                <FormattedMessage
                  id="donate.intro.paragraph1"
                  defaultMessage="YourDigitalRights.org is a free, open-source service that helps people reclaim their privacy online. It is maintained by Conscious Digital, a nonprofit organization building people-centered digital initiatives to advance digital human rights."
                />
              </p>
              <p>
                <FormattedMessage
                  id="donate.intro.paragraph2"
                  defaultMessage="We do not show ads, sell data, or rely on invasive tech. Instead, we rely on the support of a global community. Your donation directly powers the tools that let people everywhere request their data, delete their profiles, and stand up to surveillance."
                />
              </p>
            </div>

            <section className="report-section mt-12 pt-6">
              <h2 className={sectionHeading}>
                <FormattedMessage id="donate.whyDonate.title" defaultMessage="Why Donate?" />
              </h2>
              <ol className="mt-6 grid gap-x-6 sm:grid-cols-2">
                {REASONS.map((item, index) => (
                  <li key={index} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-rule py-4">
                    <span aria-hidden="true" className="text-[1.375rem] font-black leading-[1.2] text-brand">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold leading-snug text-ink">{item.title}</h3>
                      <p className={`mt-1 ${body}`}>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <section className="report-section bg-surface px-5 pb-6 lg:sticky lg:top-8">
              <h2 className="report-title">
                <FormattedMessage id="donate.waysToGive.title" defaultMessage="Ways to Give" />
              </h2>
              <p className="text-base text-ink-3">
                <FormattedMessage id="donate.waysToGive.subtitle" defaultMessage="Choose a method that works for you:" />
              </p>
              <ul className="mt-4">
                {WAYS.map((way) => (
                  <li key={way.href} className="border-t border-rule py-5">
                    <h3 className="text-lg font-bold text-ink">{way.title}</h3>
                    <p className="mt-1 text-base leading-snug text-ink-2">{way.text}</p>
                    <Button asChild variant={way.variant} className="mt-4 w-full">
                      <a href={way.href} target="_blank" rel="noopener noreferrer">
                        {way.button}
                        <ExternalLinkIcon aria-hidden="true" />
                      </a>
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </Container>

        <section className="bg-surface py-14 md:py-20">
          <Container>
            <div className="report-section grid gap-6 pt-6 lg:grid-cols-12">
              <h2 className={`${sectionHeading} lg:col-span-5`}>
                <FormattedMessage id="donate.institutional.title" defaultMessage="Institutional Support" />
              </h2>
              <div className={`space-y-4 ${body} ${inlineLinks} lg:col-span-6 lg:col-start-7`}>
                <p>
                  <FormattedMessage
                    id="donate.institutional.paragraph1"
                    defaultMessage="<a>Conscious Digital</a> is a registered nonprofit organization in Estonia (Reg. 80600079). We welcome support from foundations, companies, and philanthropic organizations."
                    values={{
                      a: chunks => (
                        <a target="_blank" rel="noopener noreferrer" href="https://consciousdigital.org/">
                          {chunks}
                        </a>
                      )
                    }}
                  />
                </p>
                <p>
                  <FormattedMessage
                    id="donate.institutional.paragraph2"
                    defaultMessage="Please <a>contact us</a> to discuss grants, matching donations, or custom sponsorships."
                    values={{
                      a: chunks => (
                        <a target="_blank" rel="noopener noreferrer" href="mailto:info@consciousdigital.org">
                          {chunks}
                        </a>
                      )
                    }}
                  />
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="on-brand bg-brand py-14 text-brand-on md:py-20">
          <Container className="grid gap-6 lg:grid-cols-12">
            <h2 className="text-[2.25rem] font-black leading-[1.05] tracking-[-0.01em] lg:col-span-5 md:text-[2.75rem]">
              <FormattedMessage id="donate.closing.title" defaultMessage="Every Bit Helps" />
            </h2>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[1.1875rem] leading-relaxed text-brand-on-soft">
                <FormattedMessage id="donate.closing.subtitle" defaultMessage="Your support keeps YourDigitalRights.org free, open, and independent. Whether it's €5 or €500, every donation makes a difference." />
              </p>
              <p className="mt-4 text-xl font-bold">
                <FormattedMessage id="donate.closing.thanks" defaultMessage="Thank you for standing up for privacy and empowering people everywhere." />
              </p>
            </div>
          </Container>
        </section>
      </main>

      <Footer/>
    </>
  );
}

export async function getStaticProps({ locale }) {
  const { getLocaleMessages } = await import('../utils/localeMessages');
  return {
    props: {
      messages: await getLocaleMessages(locale, 'donate'),
    },
  };
}
