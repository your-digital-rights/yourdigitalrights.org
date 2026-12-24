import { FormattedMessage, useIntl } from "react-intl";
import { Container } from "../Report";
import DeadlineSeal from "./DeadlineSeal";
import { displayName } from "../../utils/orgName";

function Capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// The head of the organization report: whose report it is, what the visitor
// can do, and the legal deadline seal at right.
const Hero = ({ selectedCompany, regulationType }) => {
  const intl = useIntl();
  const name = selectedCompany ? displayName(selectedCompany) : null;
  const subtitleClass = "col-start-1 row-start-2 self-center max-w-[58ch] text-lg font-normal text-ink-2 md:col-span-9 md:mt-3 md:self-start md:text-[1.1875rem]";
  const titleClass = "max-w-[24ch] text-[2.375rem] font-black leading-[1.03] tracking-[-0.015em] text-brand md:text-display";

  // On phones the seal sits beside the subtitle so the form still starts high
  // on the first screen; from the tablet breakpoint it takes the right column.
  return (
    <section id="hero" className="pb-6 pt-6 md:pb-10 md:pt-12">
      <Container className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-4 md:grid-cols-12 md:gap-x-6 md:gap-y-0">
        <div id="hero-text" className="col-span-2 md:col-span-9">
          {selectedCompany ? (
            <>
              <div className="flex items-center gap-3">
                <span id="org-logo" className="flex size-11 shrink-0 items-center justify-center overflow-hidden border border-rule bg-surface">
                  <img
                    src={`https://logo.uplead.com/${selectedCompany.url}`}
                    width={44}
                    height={44}
                    alt={intl.formatMessage({ id: "orgHero.logoAlt", defaultMessage: "{name} logo" }, { name })}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    className="size-full object-contain"
                  />
                </span>
                <p id="orgName" className="text-xl font-bold text-ink">
                  {Capitalize(selectedCompany.url)}
                </p>
              </div>
              <h1 className={`mt-4 ${titleClass}`}>
                <FormattedMessage
                  id="orgHero.title"
                  defaultMessage="Delete your {domain} account or request your data."
                  values={{ domain: name }}
                />
              </h1>
            </>
          ) : (
            <h1 id="add-org" className={titleClass}>
              <FormattedMessage id="orgHero.newOrgTitle" defaultMessage="Send a deletion or access request to any organization." />
            </h1>
          )}
        </div>
        <p className={subtitleClass}>
          {selectedCompany ? (
            <FormattedMessage
              id="orgHero.subTitle2"
              defaultMessage="Send {name} a legally binding request from your own email. Free, independent and run by a nonprofit."
              values={{ name: selectedCompany.name }}
            />
          ) : (
            <FormattedMessage
              id="orgHero.subTitleNewOrg"
              defaultMessage="Add the organization's details below and we write the request. Free, independent and run by a nonprofit."
            />
          )}
        </p>
        <div className="col-start-2 row-start-2 self-center pr-2 md:col-span-3 md:col-start-10 md:row-span-2 md:row-start-1 md:flex md:justify-end md:self-start md:pr-0">
          <DeadlineSeal regulationType={regulationType} />
        </div>
      </Container>
    </section>
  );
};
export default Hero;
