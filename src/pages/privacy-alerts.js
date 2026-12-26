import { useIntl, FormattedMessage } from "react-intl";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { Container, PageHead } from "../components/Report";
import { NextSeo } from 'next-seo';
import {generateCanonical, generateLangLinks} from "../utils/langUtils";
import { withRouter } from "next/router";
import Social from "../components/Social";
import NewsletterSignupForm from "../components/NewsletterSignupForm";

const PrivacyAlerts = ({ router }) => {
  const intl = useIntl();
  const Description = intl.formatMessage({id: "privacyAlerts.seoDescription", defaultMessage: "Subscribe to our monthly privacy alerts"});
  const BaseURL = "/privacy-alerts";

  return (
    <div>
      <NextSeo
        title = {intl.formatMessage({id: "privacyAlerts.seoTitle", defaultMessage: "Privacy Alerts"})}
        canonical = {generateCanonical(BaseURL, router.locale)}
        description = {Description}
        openGraph = {{
          description: Description,
        }}
        languageAlternates = {generateLangLinks(BaseURL)}
      />   
      <Nav />
      <main>
        <PageHead
          title={<FormattedMessage id="privacyAlerts.title" defaultMessage="Privacy Alerts" />}
          lead={
            <h2 className="max-w-[48ch] text-[1.375rem] font-semibold leading-snug text-ink md:text-[1.625rem]">
              <FormattedMessage id="privacyAlerts.description1" defaultMessage="A monthly email listing the three worst privacy-offending companies identified by our research team. Improve your privacy and take back control of your personal information by spending five minutes a month opting out of these companies." />
            </h2>
          }
        >
          <div className="mt-8">
            <NewsletterSignupForm layout="wide" />
          </div>
        </PageHead>
        <Container className="grid pb-16 md:pb-20 lg:grid-cols-12 lg:gap-6">
          <article className="prose-report report-section pt-2 lg:col-span-8">
            <h3>
              <FormattedMessage
                id="privacyAlerts.whyPrivacy"
                defaultMessage="Why you should invest in your privacy?"
              />
            </h3>
            <p>
              <FormattedMessage
                id="privacyAlerts.whyPrivacyBody1"
                defaultMessage="Every online interaction we make leaves behind traces of our personal information. Companies we interact with, data brokers, governments, and individuals who are up to no good are all interested in our data."
              />
            </p>
            <p>
              <FormattedMessage
                id="privacyAlerts.whyPrivacyBody2"
                defaultMessage="This reality leaves us exposed to a variety of influence campaigns. These include targeted online advertising, political and social manipulation via fake news, various types of fraud such as identity theft, and addictive apps and online services. All of which are made possible by the abundance of personal information we leave behind."
              />
            </p>
            <p>
              <FormattedMessage
                id="privacyAlerts.whyPrivacyBody3"
                defaultMessage="So how do we get it back under control?"
              />
            </p>
            <p>
              <FormattedMessage
                id="privacyAlerts.whyPrivacyBody4"
                defaultMessage="We have designed Privacy Alerts based on feedback from the people using our services. It is a simple way to improve your online privacy over time by spending only five minutes a month opting out of the worst-offending companies hand-picked by our research team."
              />
            </p>
          </article>
        </Container>
      </main>
      <Social sourcePage="priceAlerts"/>
      <Footer showRoadmap={false} />
    </div>
  );
};

export async function getStaticProps({ locale }) {
  const { getLocaleMessages } = await import('../utils/localeMessages');
  return {
    props: {
      messages: await getLocaleMessages(locale, 'privacy-alerts'),
    },
  };
}

export default withRouter(PrivacyAlerts);
