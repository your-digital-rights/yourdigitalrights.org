import Link from "next/link";
import { FormattedMessage } from "react-intl";
import { ReportSection, linkClass } from "../Report";

// Links to other organizations in the same industry.
const RelatedOrgs = ({ organizations }) => {
  if (!organizations || organizations.length === 0) {
    return null;
  }
  return (
    <ReportSection
      id="related-orgs"
      title={<FormattedMessage id="relatedOrgs.title" defaultMessage="Other organizations in this industry" />}
    >
      <ul className="flex flex-col gap-1.5 pt-1">
        {organizations.map((org) => (
          <li key={org.url}>
            <Link className={linkClass} href={`/d/${org.url}`}>
              {org.name}
            </Link>
          </li>
        ))}
      </ul>
    </ReportSection>
  );
};

export default RelatedOrgs;
