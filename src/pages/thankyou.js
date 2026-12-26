import { useIntl, FormattedMessage } from "react-intl";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { NextSeo } from 'next-seo';
import {generateCanonical, generateLangLinks} from "../utils/langUtils";
import { withRouter } from "next/router";
import ThanksMessage from "../components/ThanksMessage";
import PropTypes from 'prop-types';

const PrivacyAlerts = ({ router }) => {
  const intl = useIntl();
  const Description = intl.formatMessage({id: "thankyou.description", defaultMessage: "Your request is ready to send."});
  const BaseURL = "/thankyou";

  return (
    <div>
      <NextSeo
        title = {intl.formatMessage({id: "thankyou.seotitle", defaultMessage: "Your request is ready"})}
        canonical = {generateCanonical(BaseURL, router.locale)}
        description = {Description}
        openGraph = {{
          description: Description,
        }}
        languageAlternates = {generateLangLinks(BaseURL)}
      />   
      <Nav />
      <main>
          <ThanksMessage
            id="ThanksMessageContainer"
            className="thanks-message"
            requestType={router.query.requestType}
            regulationType={router.query.regulationType}
            selectedActionName={router.query.selectedActionName}
          />
      </main>
      <Footer showRoadmap={false} />
    </div>
  );
};

export async function getStaticProps({ locale }) {
  const { getLocaleMessages } = await import('../utils/localeMessages');
  return {
    props: {
      messages: await getLocaleMessages(locale, 'thankyou'),
    },
  };
}

export default withRouter(PrivacyAlerts);
