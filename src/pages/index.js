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

const Index = ({ router }) => {
  const intl = useIntl();
  const BaseURL = "";
  const Description = intl.formatMessage({id: "index.description", defaultMessage: "Delete your account or access the personal data organizations have on you using this free service."});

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
        <Hero>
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
  return {
    props: {
      messages: await getLocaleMessages(locale),
    },
  };
}

export default withRouter(Index);
