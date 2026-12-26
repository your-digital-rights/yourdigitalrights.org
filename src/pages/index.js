import { useIntl } from "react-intl";
import Subscribe from "../components/Subscribe";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Nav from "../components/Nav";
import SearchForm from "../components/SearchForm";
import {generateCanonical, generateLangLinks} from "../utils/langUtils";
import { NextSeo } from 'next-seo';
import { withRouter } from "next/router";
import PressCoverage from "../components/PressCoverage";

const Index = ({ router, totalRequests }) => {
  const intl = useIntl();
  const BaseURL = "";
  const Description = intl.formatMessage({id: "index.description", defaultMessage: "Delete your account or get a copy of your personal data from any organization. Free, from a nonprofit."});

  return (
    <div>
      <NextSeo
        canonical = {generateCanonical(BaseURL, router.locale)}
        description = {Description}
        openGraph = {{
          description: Description,
        }}
        languageAlternates = {generateLangLinks(BaseURL)}
      />
      <Nav />
      <main>
        <Hero totalRequests={totalRequests}>
          <SearchForm />
        </Hero>
        <PressCoverage />
        <HowItWorks />
        <FAQ />
      </main>
      <Subscribe page="homepage" />
      <Footer />
    </div>
  );
}

export async function getStaticProps({ locale }) {
  const { getLocaleMessages } = await import('../utils/localeMessages');

  // The live total from the database, as on the statistics page.
  const { getTotalRequestsOrNull } = await import('../utils/requestTotal');
  const totalRequests = await getTotalRequestsOrNull();

  return {
    props: {
      messages: await getLocaleMessages(locale, 'index'),
      totalRequests,
    },
    // Refresh the figure once a day.
    revalidate: 24 * 60 * 60,
  };
}

export default withRouter(Index);
