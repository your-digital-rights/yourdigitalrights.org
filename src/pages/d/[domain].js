import { useIntl } from "react-intl";
import { useState } from "react";
import AboutOrg, { OrgProfile } from "../../components/AboutOrg";
import Subscribe from "../../components/Subscribe";
import Footer from "../../components/Footer";
import Hero from "../../components/OrgHero";
import Nav from "../../components/Nav";
import PersonalInfoForm from "../../components/PersonalInfoForm";
import SearchForm from "../../components/SearchForm";
import { Container, ReportSection } from "../../components/Report";
import {
  Title as HowItWorksTitle,
  SearchTitle,
  SearchBody,
  FillInTitle,
  FillInBody,
  SendTitle,
  SendBody,
} from "../../components/HowItWorks/text";
import { fetchDomainDetails } from "../../utils/domains";
import { NextSeo } from 'next-seo';
import {generateCanonical, generateLangLinks} from "../../utils/langUtils";
import { withRouter } from "next/router";

const STEPS = [
  { title: SearchTitle, body: SearchBody },
  { title: FillInTitle, body: FillInBody },
  { title: SendTitle, body: SendBody },
];

// The three steps, compact, for the left column of the report.
function HowItWorksSteps() {
  return (
    <ReportSection title={HowItWorksTitle}>
      <ol>
        {STEPS.map((step, index) => (
          <li key={index} className="grid grid-cols-[1.75rem_1fr] gap-x-2 border-t border-rule py-2.5 text-[0.9375rem] leading-snug text-ink-2">
            <span aria-hidden="true" className="font-black text-brand">{index + 1}</span>
            <p><strong className="font-bold text-ink">{step.title}</strong> {step.body}</p>
          </li>
        ))}
      </ol>
    </ReportSection>
  );
}

function Capitalize(str){
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const Org = ({ organization, router, newOrg }) => {
  const intl = useIntl();
  const [regulationType, setRegulationType] = useState("GDPR");
  const Title = organization ?
    intl.formatMessage({id: "org.titleExistingOrg", defaultMessage: "Delete Your {org} Account or Get a Copy of Your Data"},{org: Capitalize(organization.url)}) :
    intl.formatMessage({id: "org.titleNewOrg", defaultMessage: "Send GDPR, CCPA and LGPD Data Deletion and Access Requests"});
  const Description = organization ?
    intl.formatMessage({id: "org.descriptionExistingOrg", defaultMessage:"Request account deletion or a copy of your personal data from {org} quickly and easily."},{org: Capitalize(organization.url)}) :
    intl.formatMessage({id: "org.DescriptionNewOrg", defaultMessage:"Send GDPR, CCPA and LGPD data deletion and access requests to any organization quickly and easily."});
  const BaseURL = organization ?
    "/d/" + organization.url :
    "/d/add";

  return (
    <div>
      <NextSeo
        title = {Title}
        canonical = {generateCanonical(BaseURL, router.locale)}
        description = {Description}
        openGraph = {{
          description: Description,
        }}
        languageAlternates = {generateLangLinks(BaseURL)}
      />
      <Nav>
        <div className="border-b border-rule bg-surface py-3">
          <Container>
            <SearchForm size="md" autoFocus={false} className="max-w-[44rem]" />
          </Container>
        </div>
      </Nav>
      <main>
        <Hero selectedCompany={organization} regulationType={regulationType} />
        <Container className="grid gap-10 pb-16 md:pb-20 lg:grid-cols-12 lg:gap-6">
          <div className="order-2 flex flex-col gap-8 lg:order-1 lg:col-span-5">
            {!newOrg && organization && <AboutOrg selectedCompany={organization} />}
            <HowItWorksSteps />
            {!newOrg && organization && <OrgProfile selectedCompany={organization} />}
          </div>
          <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <PersonalInfoForm
              selectedCompany={organization}
              onRegulationChange={setRegulationType}
            />
          </div>
        </Container>
      </main>
      <Subscribe page="org" />
      <Footer />
    </div>
  )
}


// Render all pages on first request (to reduce build time)
export async function getStaticPaths() {
  return { paths: [], fallback: 'blocking' }
}

export async function getStaticProps({ params, locale }) {
  const { getLocaleMessages } = await import('../../utils/localeMessages');
  const messages = await getLocaleMessages(locale);

  if (params.domain == 'add') {
    return {
      props: {
        newOrg: true,
        messages,
      }
    }
  } 
  
  // A lookup failure is deliberately left to propagate. With a one year
  // revalidate window, caching a notFound for a domain we simply could not
  // reach would hide it for a year; failing lets the next request retry.
  const data = await fetchDomainDetails(params.domain);

  if (typeof data == 'undefined') {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      organization: data['Domain'],
      messages,
    },
    // Domain profiles change infrequently. Refresh them explicitly when the
    // source data changes instead of letting crawler traffic drive regeneration.
    revalidate: 365 * 24 * 60 * 60, // 1 year
  }
}

export default withRouter(Org);
