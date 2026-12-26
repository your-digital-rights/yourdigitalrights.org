import { useIntl, FormattedMessage } from "react-intl";
import Footer from "../../../components/Footer";
import DeletePII from "../../../components/DeletePII";
import Nav from "../../../components/Nav";
import { Container } from "../../../components/Report";
import { NextSeo } from 'next-seo';
import {generateCanonical, generateLangLinks} from "../../../utils/langUtils";
import { useRouter } from 'next/router'


const DeleteData = ({ initialUuid }) => {
  const router = useRouter();
  const uuid = router.query.uuid || initialUuid;
  const intl = useIntl();
  const Description = intl.formatMessage({id: "deletemydata.description", defaultMessage: "Delete my data"});
  const BaseURL = "/r/" + uuid + "/delete";

  return (
    <div>
      <NextSeo
        title = {intl.formatMessage({id: "deletemydata.title", defaultMessage: "Delete my data"})}
        canonical = {generateCanonical(BaseURL, router.locale)}
        description = {Description}
        openGraph = {{
          description: Description,
        }}
        languageAlternates = {generateLangLinks(BaseURL)}
      />   
      <Nav />
      <main className="py-12 md:py-16">
        <Container>
          <DeletePII uuid={uuid} />
        </Container>
      </main>
      <Footer showRoadmap={false} />
    </div>
  );
};

export async function getServerSideProps(context) {
  const { getLocaleMessages } = await import('../../../utils/localeMessages');
  return {
    props: {
      initialUuid: context.params.uuid,
      messages: await getLocaleMessages(context.locale, 'r/[uuid]/delete'),
    },
  };
}

export default DeleteData;
