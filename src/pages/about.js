import { useIntl, FormattedMessage } from "react-intl"
import Footer from "../components/Footer"
import Nav from "../components/Nav"
import Donations from "../components/Donations"
import { NextSeo } from "next-seo"
import { generateCanonical, generateLangLinks } from "../utils/langUtils"
import { withRouter } from "next/router"
import Image from "next/image"
import { Container, PageHead, linkClass } from "../components/Report"

const sectionHeading = "text-[2rem] font-black leading-[1.08] tracking-[-0.01em] text-brand md:text-[2.25rem]"
const body = "text-[1.0625rem] leading-relaxed text-ink-2"
const inlineLinks =
  "[&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px] [&_a:hover]:text-brand-hover"

const external = { target: "_blank", rel: "noopener noreferrer" }

const APPROACH = [
  {
    title: <FormattedMessage id="about.privacyFirstTitle" defaultMessage="Privacy-First by Design" />,
    text: <FormattedMessage id="about.privacyFirstText" defaultMessage="We collect no personal data by default, run no ads, and never sell user information." />,
  },
  {
    title: <FormattedMessage id="about.openSourceTitle" defaultMessage="Open Source & Transparent" />,
    text: <FormattedMessage id="about.openSourceText" defaultMessage="All code, data, and methods are public and free to reuse." />,
  },
  {
    title: <FormattedMessage id="about.globalTitle" defaultMessage="Global & Inclusive" />,
    text: (
      <FormattedMessage
        id="about.globalText"
        defaultMessage="We support 25+ data protection laws, covering more than four billion people, and our platform is available in multiple languages thanks to a growing volunteer community."
      />
    ),
  },
  {
    title: <FormattedMessage id="about.supportTitle" defaultMessage="End-to-End Support" />,
    text: (
      <FormattedMessage
        id="about.supportText"
        defaultMessage="From sending your first request to filing a complaint with a regulator, our tools help you every step of the way."
      />
    ),
  },
]

const FOUNDERS = [
  {
    src: "/images/yoav.webp",
    alt: "Yoav Aviram",
    name: <FormattedMessage id="about.founder1Name" defaultMessage="Yoav Aviram" />,
    role: <FormattedMessage id="about.founder1Role" defaultMessage="Human Rights Activist, Author, Philosopher" />,
  },
  {
    src: "/images/rafa.webp",
    alt: "Rafa Prada",
    name: <FormattedMessage id="about.founder2Name" defaultMessage="Rafa Prada" />,
    role: <FormattedMessage id="about.founder2Role" defaultMessage="Design Consultant and Visiting Lecturer at UCL and UAL" />,
  },
]

const CONTRIBUTORS = [
  {
    name: "Hans Sprecher",
    href: "https://www.linkedin.com/in/hanssprecher/",
    role: <FormattedMessage id="about.contributorsBody1" defaultMessage="Frontend web developer." />,
  },
  {
    name: "Mark Gerrard",
    href: "https://www.linkedin.com/in/mark-gerrard-56865012/",
    role: <FormattedMessage id="about.contributorsBody3" defaultMessage="Frontend web developer." />,
  },
  {
    name: "Ricardo Hernandez",
    href: "https://www.linkedin.com/in/richerve/",
    role: <FormattedMessage id="about.contributorsBody5" defaultMessage="Infrastructure Engineer." />,
  },
  {
    name: "Rob Chandler",
    href: "https://www.linkedin.com/in/robertchandler85",
    role: (
      <FormattedMessage
        id="about.createdByBody2"
        defaultMessage="Frontend web developer, mobile app developer and creator of Skyjacker, the AR flight tracking game."
      />
    ),
  },
  {
    name: "Steeve George Vadakkumchery",
    href: "https://www.linkedin.com/in/steeve-george-vadakkumchery-2319878a/",
    role: <FormattedMessage id="about.contributorsBody4" defaultMessage="Frontend web developer." />,
  },
  {
    name: "Kyohei Hamaguchi",
    href: "https://tnzk.org",
    role: (
      <FormattedMessage
        id="about.contributorsBody6"
        defaultMessage="Full stack engineer, contributed APPI support and overall Japanese translation of the website."
      />
    ),
  },
]

const SPONSORS = [
  {
    src: "/images/sponsors/crunchbase.png",
    alt: "Crunchbase",
    text: (
      <FormattedMessage
        id="about.sponsorsBody2"
        defaultMessage="{crunchbase} - for providing a snapshot of their company database which we use to enrich our list of organizations."
        values={{ crunchbase: <a href="https://www.crunchbase.com" {...external}>Crunchbase</a> }}
      />
    ),
  },
  {
    src: "/images/sponsors/featureupvote.png",
    alt: "FeatureUpvote",
    text: (
      <FormattedMessage
        id="about.sponsorsBody3"
        defaultMessage="{featureupvote} - for providing an effective way to gather community feedback regarding our {roadmap}."
        values={{
          featureupvote: <a href="https://featureupvote.com" {...external}>FeatureUpvote</a>,
          roadmap: <a href="https://wishlist.opt-out.eu" {...external}>roadmap</a>,
        }}
      />
    ),
  },
  {
    src: "/images/sponsors/innocraft.png",
    alt: "Innocraft",
    text: (
      <FormattedMessage
        id="about.sponsorsBody4"
        defaultMessage="{innocraft} - for providing a hosted version of Matomo (Piwik), the open-source and privacy-minded web analytics platform."
        values={{ innocraft: <a href="https://innocraft.cloud" {...external}>Innocraft</a> }}
      />
    ),
  },
  {
    src: "/images/sponsors/smoothwebsites.png",
    alt: "Smooth Websites",
    text: (
      <FormattedMessage
        id="about.sponsorsBody6"
        defaultMessage="{sws} - for helping us implement an SEO strategy."
        values={{ sws: <a href="https://smoothwebsites.net/" {...external}>Smooth Websites</a> }}
      />
    ),
  },
  {
    src: "/images/sponsors/assisemendes.png",
    alt: "Assis e Mendes Advogados",
    text: (
      <FormattedMessage
        id="about.sponsorsBody7"
        defaultMessage="{ama} - for helping us understand, and support the Brazilian data privacy regulation, Lei Geral de Proteção de Dados Pessoais (LGPD)."
        values={{ ama: <a href="https://assisemendes.com.br/" {...external}>Assis e Mendes Advogados</a> }}
      />
    ),
  },
]

const STATS = [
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
]

const About = ({ router }) => {
  const intl = useIntl()
  const Description = intl.formatMessage({ id: "about.newDescription", defaultMessage: "YourDigitalRights.org is a free, open-source service that helps people take back control of their online privacy." })
  const BaseURL = "/about"

  return (
    <div>
      <NextSeo
        title={intl.formatMessage({ id: "about.title", defaultMessage: "About Us" })}
        canonical={generateCanonical(BaseURL, router.locale)}
        description={Description}
        openGraph={{
          description: Description,
        }}
        languageAlternates={generateLangLinks(BaseURL)}
      />
      <Nav />

      <main>
        <PageHead
          title={<FormattedMessage id="about.heroTitle" defaultMessage="Taking Back Control of Your Personal Data" />}
          lead={
            <FormattedMessage
              id="about.heroSubtitle"
              defaultMessage="YourDigitalRights.org is a free, open-source service that helps people take back control of their online privacy. We make it simple to exercise your legal rights over your personal data — to ask companies to delete it, access it, or stop selling it — under privacy laws like the GDPR, CCPA, and dozens more around the world."
            />
          }
        />

        <Container className="grid gap-12 pb-16 md:pb-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <p className={`${body} max-w-[65ch]`}>
              <FormattedMessage
                id="about.introText"
                defaultMessage="With just a few clicks, you can find thousands of companies that hold your data and send them a legally-binding request. Our built-in follow-up system keeps track of your requests and helps you escalate cases to the right regulator when organizations fail to comply."
              />
            </p>

            <section className="report-section mt-12 pt-6">
              <h2 className={sectionHeading}>
                <FormattedMessage id="about.whyWeExist" defaultMessage="Why We Exist" />
              </h2>
              <div className={`mt-4 max-w-[65ch] space-y-4 ${body} ${inlineLinks}`}>
                <p>
                  <FormattedMessage
                    id="about.whyWeExistText1"
                    defaultMessage="The internet was built for people — but today, most of it is powered by the trade in our personal information. We believe everyone deserves digital privacy by default, not just by law. YourDigitalRights.org was created to make those rights practical, simple, and enforceable."
                  />
                </p>
                <p>
                  <FormattedMessage
                    id="about.whyWeExistText2"
                    defaultMessage="We are part of {cd}, a nonprofit organization advancing digital human rights worldwide. Together, we build open, people-centered tools that empower individuals — not corporations or governments — to be first-class citizens in the digital world."
                    values={{
                      cd: (
                        <a target="_blank" href="https://consciousdigital.org/" rel="noreferrer">
                          <FormattedMessage id="about.consciousDigitalLink" defaultMessage="Conscious Digital" />
                        </a>
                      ),
                    }}
                  />
                </p>
              </div>
            </section>

            <section className="report-section mt-12 pt-6">
              <h2 className={sectionHeading}>
                <FormattedMessage id="about.ourApproach" defaultMessage="Our Approach" />
              </h2>
              <ol className="mt-6 grid gap-x-6 sm:grid-cols-2">
                {APPROACH.map((item, index) => (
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
            <section className="report-section lg:sticky lg:top-8">
              <h2 className="report-title">
                <FormattedMessage id="about.impactTitle" defaultMessage="Real-World Impact" />
              </h2>
              <dl>
                {STATS.map((stat, index) => (
                  <div key={index} className="border-t border-rule py-4">
                    <dt className="text-[2.25rem] font-black leading-none text-brand">{stat.number}</dt>
                    <dd className="mt-1.5 text-base leading-snug text-ink-2">{stat.text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </Container>

        <section className="bg-surface py-14 md:py-20">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="report-section pt-6 lg:col-span-5">
              <h2 className={sectionHeading}>
                <FormattedMessage id="about.foundersTitle" defaultMessage="Our Founders" />
              </h2>
              <p className={`mt-3 ${body}`}>
                <FormattedMessage
                  id="about.foundersSubtitle"
                  defaultMessage="YourDigitalRights.org was founded by two passionate advocates for digital rights and human-centered design."
                />
              </p>
              <ul className="mt-6">
                {FOUNDERS.map((founder) => (
                  <li key={founder.src} className="grid grid-cols-[6rem_1fr] items-center gap-5 border-t border-rule py-5">
                    <Image
                      src={founder.src}
                      alt={founder.alt}
                      width={96}
                      height={96}
                      sizes="96px"
                      className="size-24 object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-ink">{founder.name}</h3>
                      <p className="mt-1 text-base leading-snug text-ink-2">{founder.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="report-section pt-6 lg:col-span-6 lg:col-start-7">
              <h2 className={sectionHeading}>
                <FormattedMessage id="about.contributors" defaultMessage="Contributors" />
              </h2>
              <p className={`mt-3 ${body}`}>
                <FormattedMessage
                  id="about.contributorsSubtitle"
                  defaultMessage="We're grateful to the talented developers and engineers who have contributed their time and expertise to make YourDigitalRights.org better for everyone."
                />
              </p>
              <dl className="mt-6">
                {CONTRIBUTORS.map((person) => (
                  <div key={person.name} className="grid gap-1 border-t border-rule py-3.5 sm:grid-cols-[minmax(12rem,40%)_1fr] sm:gap-4">
                    <dt>
                      <a className={linkClass} href={person.href} {...external}>
                        {person.name}
                      </a>
                    </dt>
                    <dd className="text-base leading-snug text-ink-2">{person.role}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>

        <section className="py-14 md:py-20">
          <Container>
            <div className="report-section pt-6">
              <h2 className={sectionHeading}>
                <FormattedMessage id="about.sponsors" defaultMessage="Supporting Organizations" />
              </h2>
              <p className={`mt-3 max-w-[65ch] ${body}`}>
                <FormattedMessage id="about.sponsorsTitle" defaultMessage="We'd like to thank the following organizations for supporting our open-source effort by providing a free or discounted version of their services:" />
              </p>
              <ul className="mt-6 grid gap-x-6 md:grid-cols-2">
                {SPONSORS.map((sponsor) => (
                  <li key={sponsor.src} className="grid grid-cols-[3.5rem_1fr] items-center gap-5 border-t border-rule py-5">
                    <Image
                      src={sponsor.src}
                      alt={sponsor.alt}
                      width={56}
                      height={56}
                      sizes="56px"
                      className="size-14 object-contain"
                    />
                    <p className={`${body} ${inlineLinks}`}>{sponsor.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      </main>
      <Donations />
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

export default withRouter(About)
