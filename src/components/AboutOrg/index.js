import { FormattedMessage } from "react-intl";
import { useState } from "react";
import { FactRow, ReportSection, linkClass } from "../Report";

const has = (value) => typeof value === "string" && value.trim().length > 0;

// Strip the trailing colon the shared labels carry ("Industry:") since the fact
// table already separates label and value. Each label stays a literal
// FormattedMessage so the string extractor keeps it.
const noColon = (chunks) => String(chunks.join ? chunks.join("") : chunks).replace(/[:：]\s*$/, "");

// The organization's facts as a report table.
const AboutOrg = ({ selectedCompany }) => {
  return (
    <ReportSection
      id="about-org"
      title={<FormattedMessage id="aboutOrg.details" defaultMessage="About {org}" values={{ org: selectedCompany.name }} />}
    >
      <dl id="about-detail-text">
        <FactRow label={<FormattedMessage id="aboutOrg.email" defaultMessage="Email:">{noColon}</FormattedMessage>}>
          <a className={linkClass} target="_blank" rel="noreferrer noopener" href={`mailto:${selectedCompany.email}`}>
            {selectedCompany.email}
          </a>
        </FactRow>
        {has(selectedCompany.privacyPolicy) && (
          <FactRow label={<FormattedMessage id="footer.privacyPolicy" defaultMessage="<a>Privacy Policy</a>" values={{ a: (txt) => txt }} />}>
            <FormattedMessage
              id="aboutOrg.privacyPolicy"
              defaultMessage="View {org}'s <a>Privacy Policy</a>"
              values={{
                org: selectedCompany.name,
                a: (txt) => (
                  <a
                    key="about-org-privacy-policy-link"
                    className={linkClass}
                    target="_blank"
                    rel="nofollow noreferrer noopener"
                    href={selectedCompany.privacyPolicy}
                  >
                    {txt}
                  </a>
                ),
              }}
            />
          </FactRow>
        )}
        {has(selectedCompany.industries) && (
          <FactRow label={<FormattedMessage id="aboutOrg.industry" defaultMessage="Industry:">{noColon}</FormattedMessage>}>{selectedCompany.industries}</FactRow>
        )}
        {has(selectedCompany.type) && (
          <FactRow label={<FormattedMessage id="aboutOrg.type" defaultMessage="Company Type:">{noColon}</FormattedMessage>}>{selectedCompany.type}</FactRow>
        )}
        {has(selectedCompany.headquarters) && (
          <FactRow label={<FormattedMessage id="aboutOrg.headquarters" defaultMessage="Headquarters:">{noColon}</FormattedMessage>}>{selectedCompany.headquarters}</FactRow>
        )}
        {has(selectedCompany.founded) && (
          <FactRow label={<FormattedMessage id="aboutOrg.founded" defaultMessage="Founded:">{noColon}</FormattedMessage>}>{selectedCompany.founded}</FactRow>
        )}
      </dl>
    </ReportSection>
  );
};

// What the organization says about itself, below the fold.
export const OrgProfile = ({ selectedCompany }) => {
  const [showMore, setShowMore] = useState(false);
  const hasWords = has(selectedCompany.slogan) || has(selectedCompany.description);
  if (!hasWords && !has(selectedCompany.specialties)) {
    return null;
  }
  const description = selectedCompany.description || "";
  const truncated = description.length > 300;

  return (
    <ReportSection id="about-org-text" title={<FormattedMessage id="aboutOrg.description" defaultMessage="In their own words:">{noColon}</FormattedMessage>}>
      <div className="flex flex-col gap-3 pt-1 text-[1.0625rem] leading-relaxed text-ink-2">
        {has(selectedCompany.slogan) && <p className="font-semibold text-ink">{selectedCompany.slogan}</p>}
        {has(description) && (
          <div>
            <p id="about-org-description">
              {showMore ? description.substring(0, 2000) : description.substring(0, 300)}
              {!showMore && truncated && "…"}
            </p>
            {truncated && (
              <button
                type="button"
                className={`mt-2 cursor-pointer ${linkClass}`}
                aria-expanded={showMore}
                aria-controls="about-org-description"
                onClick={() => setShowMore(!showMore)}
              >
                {showMore ? "Show less" : "Show more"}
              </button>
            )}
          </div>
        )}
        {has(selectedCompany.specialties) && (
          <p>
            <strong className="font-bold text-ink">
              <FormattedMessage id="aboutOrg.specialties" defaultMessage="Company Specialties:" />
            </strong>{" "}
            {selectedCompany.specialties}
          </p>
        )}
      </div>
    </ReportSection>
  );
};

export default AboutOrg;
