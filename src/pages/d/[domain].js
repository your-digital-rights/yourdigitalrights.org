import { useIntl, FormattedMessage } from "react-intl";
import { useState } from "react";
import AboutOrg, { OrgProfile } from "../../components/AboutOrg";
import Subscribe from "../../components/Subscribe";
import Footer from "../../components/Footer";
import Hero from "../../components/OrgHero";
import Nav from "../../components/Nav";
import PersonalInfoForm from "../../components/PersonalInfoForm";
import SearchForm from "../../components/SearchForm";
import RelatedOrgs from "../../components/RelatedOrgs";
import { Container, ReportSection } from "../../components/Report";
import { Title as HowItWorksTitle } from "../../components/HowItWorks/text";
import { fetchDomainDetails } from "../../utils/domains";
import { NextSeo } from 'next-seo';
import Head from "next/head";
import {generateCanonical, generateLangLinks} from "../../utils/langUtils";
import { withRouter } from "next/router";
import { displayName } from "../../utils/orgName";

const STEPS = [
  {
    title: <FormattedMessage id="orgSteps.fillTitle" defaultMessage="Fill in the form" />,
    body: <FormattedMessage id="orgSteps.fillBody" defaultMessage="Choose deletion or a copy of your data, and add your name." />,
  },
  {
    title: <FormattedMessage id="orgSteps.sendTitle" defaultMessage="Send it from your own email" />,
    body: <FormattedMessage id="orgSteps.sendBody" defaultMessage="We write the legal request for you. It opens in your email, ready to send." />,
  },
  {
    title: <FormattedMessage id="orgSteps.followUpTitle" defaultMessage="Get help if they do not reply" />,
    body: <FormattedMessage id="orgSteps.followUpBody" defaultMessage="Turn on Smart Follow-up and we email you when it is time to send a reminder or complain to the regulator." />,
  },
];

// What happens, in order, beside the form. The sequence is the information,
// so the steps carry numbers.
function OrgSteps() {
  return (
    <ReportSection id="org-steps" title={HowItWorksTitle}>
      <ol>
        {STEPS.map((step, index) => (
          <li key={index} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-rule py-3 first:border-t-0 first:pt-1">
            <span aria-hidden="true" className="text-[1.75rem] font-black leading-none text-brand tabular-nums">{index + 1}</span>
            <div>
              <p className="text-base font-bold leading-snug text-ink">{step.title}</p>
              <p className="mt-0.5 text-[0.9375rem] leading-snug text-ink-2">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </ReportSection>
  );
}

const Org = ({ organization, requestCount, countedAt, related, router, newOrg }) => {
  const intl = useIntl();
  const orgName = organization ? displayName(organization) : null;
  const [regulationType, setRegulationType] = useState("GDPR");
  const Title = organization ?
    intl.formatMessage({id: "org.titleExistingOrg", defaultMessage: "Delete Your {org} Account or Get a Copy of Your Data"},{org: orgName}) :
    intl.formatMessage({id: "org.titleNewOrg", defaultMessage: "Send GDPR, CCPA and LGPD Data Deletion and Access Requests"});
  const Description = organization ?
    intl.formatMessage({id: "org.descriptionExistingOrg", defaultMessage: "Send {org} a legally binding request to delete your account or send you a copy of your data. Free, from a nonprofit."},{org: orgName}) :
    intl.formatMessage({id: "org.DescriptionNewOrg", defaultMessage:"Send GDPR, CCPA and LGPD data deletion and access requests to any organization quickly and easily."});
  const BaseURL = organization ?
    "/d/" + organization.url :
    "/d/add";

  const canonical = generateCanonical(BaseURL, router.locale);
  // Says what the page is about for search engines and AI systems. "<" is
  // escaped because the organization's details come from the database.
  const structuredData = organization && JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: Title,
    description: Description,
    url: canonical,
    inLanguage: router.locale,
    about: {
      "@type": "Organization",
      name: orgName,
      url: "https://" + organization.url,
      ...(organization.email ? { email: organization.email } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: "YourDigitalRights.org",
      url: "https://yourdigitalrights.org",
    },
  }).replace(/</g, "\\u003c");

  return (
    <div>
      {structuredData && (
        <Head>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
        </Head>
      )}
      <NextSeo
        title = {Title}
        canonical = {canonical}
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
            <OrgSteps />
            {!newOrg && organization && <AboutOrg selectedCompany={organization} requestCount={requestCount} countedAt={countedAt} />}
            {!newOrg && organization && <OrgProfile selectedCompany={organization} />}
            {!newOrg && organization && <RelatedOrgs organizations={related} />}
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
  const messages = await getLocaleMessages(locale, 'd/[domain]');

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

  // The request count is extra. If it cannot be read the page still builds,
  // without it, and is rebuilt a day later instead of a year later so the
  // count is not missing for a year.
  let requestCount = null;
  let countFailed = false;
  try {
    const { getOrgRequestCount } = await import('../../utils/orgRequestCount');
    requestCount = await getOrgRequestCount(data['Domain'].url);
  } catch (error) {
    countFailed = true;
    console.error(`Request count lookup failed for ${data['Domain'].url}:`, error);
  }

  // Other organizations in the same industry, from the file
  // scripts/build-industry-groups.mjs writes. Read on the server only.
  const { default: industryGroups } = await import('../../data/industryGroups.json');
  const { relatedOrgs } = await import('../../utils/relatedOrgs');
  const related = relatedOrgs(industryGroups, data['Domain']);

  return {
    props: {
      organization: data['Domain'],
      related,
      requestCount,
      // When the count was read. The page dates the count with it, so the
      // number stays true until the next rebuild.
      countedAt: new Date().toISOString(),
      messages,
    },
    // Domain profiles change infrequently. Refresh them explicitly when the
    // source data changes instead of letting crawler traffic drive regeneration.
    revalidate: countFailed ? 24 * 60 * 60 : 365 * 24 * 60 * 60, // 1 day after a failed count, otherwise 1 year
  }
}

export default withRouter(Org);
