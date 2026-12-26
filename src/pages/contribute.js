import { useIntl, FormattedMessage } from "react-intl";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import Social from "../components/Social";
import { Container } from "../components/Report";
import Donations from "../components/Donations";
import { NextSeo } from 'next-seo';
import {generateCanonical, generateLangLinks} from "../utils/langUtils";
import { useRouter } from "next/router";


export default function Contribute(){
  const intl = useIntl();
  const router = useRouter();
  const Description = intl.formatMessage({id: "contribute.description", defaultMessage: "Help us improve YourDigitalRights.org."});
  const BaseURL = "/contribute";

  return (
    <div>
      <NextSeo
        title = {intl.formatMessage({id: "contribute.title", defaultMessage: "Contribute"})}
        canonical = {generateCanonical(BaseURL, router.locale)}
        description = {Description}
        openGraph = {{
          description: Description,
        }}
        languageAlternates = {generateLangLinks(BaseURL)}
      />   
      <Nav />
      <main className="pb-16 pt-10 md:pb-20 md:pt-14">
        <Container className="grid lg:grid-cols-12 lg:gap-6">
        <article className="prose-report lg:col-span-8">
          <h1 className="mb-6 text-[2.5rem] font-black leading-[1.04] tracking-[-0.015em] text-brand md:text-display">
            <FormattedMessage id="contribute.title" defaultMessage="Contribute" />
          </h1>
          <div>
            <FormattedMessage
              id="contribute.subtitle"
              defaultMessage="This project is developed and maintained entirely by volunteers. If you are concerned about the loss of privacy, rampant surveillance capitalism, micro-targeting and misinformation and the addictive nature of digital services then you can help:"
            />
          </div>
          <h2>
            <FormattedMessage id="contribute.reportAProblemTitle" defaultMessage="Report a Problem" />
          </h2>
          <div>
            <FormattedMessage            
                id="contribute.reportAProblem" 
                defaultMessage="If you experience problems with this site you can report them in the <a1>issue tracker</a1>, or via <a2>email</a2>." 
                values={{
                a1: chunks =>  (
                    <a 
                        href='https://github.com/your-digital-rights/yourdigitalrights.org/issues'
                        target="_blank"
                    >
                        {chunks}
                    </a>
                    ),
                a2: chunks =>  (
                    <a 
                        href="mailto:info@yourdigitalrights.org?subject=I'd like to report a problem"
                        target="_blank"
                    >
                        {chunks}
                    </a>
                    ),                    
                }}
              />
          </div>
          <h2>
            <FormattedMessage id="contribute.devTitle" defaultMessage="Help with Development" />
          </h2>          
          <div>
            <FormattedMessage
                id="contribute.devSkills"
                defaultMessage="We are currently looking for Machine Learning, React and AWS engineers."
              />
              {" "}
              <FormattedMessage
              id="contribute.dev"
              defaultMessage="Our repositories are hosted on GitHub, with the main one being for this <a>website</a>. The best way to start is to get in touch via <email>email</email>. We will then add you to our slack channel and share ongoing development efforts. Alternatively, feel free to clone the repository and submit merge requests."
              values={{
                a: chunks =>  (
                    <a 
                        href='https://github.com/your-digital-rights/yourdigitalrights.org'
                        target="_blank"
                    >
                        {chunks}
                    </a>
                    ),
                email: chunks =>  (
                    <a 
                      href="mailto:info@yourdigitalrights.org?subject=I'd like to help with development"
                      target="_blank"
                    >
                        {chunks}
                    </a>
                    ),                      
              }}              
            />
          </div>        
          <h2>
            <FormattedMessage id="contribute.researchTitle" defaultMessage="Help with research" />
          </h2>          
          <div>
            <FormattedMessage
              id="contribute.research"
              defaultMessage="We are always looking for better ways to promote Digital Rights and make them more accessible. Whether it's to better understand how people use technology or how organizations abuse it, there are always research projects going on. Please <email>email</email> us if you'd like to get involved."
              values={{
                email: chunks =>  (
                    <a 
                        href="mailto:info@yourdigitalrights.org?subject=I'd like to help with research"
                        target="_blank"
                    >
                        {chunks}
                    </a>
                    ),                      
              }}              
            />
          </div>    
          <h2>
            <FormattedMessage id="contribute.creditTitle" defaultMessage="Credit" />
          </h2>          
          <div>
            <FormattedMessage
              id="contribute.creadit"
              defaultMessage="While we cannot afford to pay you for your work, we are more than happy to give you credit for your contributions, whether it's on this website, on github, or in other ways."           
            />
          </div> 
        </article>
        </Container>
      </main>
      <Social offset={true} sourcePage="contribute" />
      <Donations />
      <Footer />
    </div>
  );
};

export async function getStaticProps({ locale }) {
  const { getLocaleMessages } = await import('../utils/localeMessages');
  return {
    props: {
      messages: await getLocaleMessages(locale, 'contribute'),
    },
  };
}
