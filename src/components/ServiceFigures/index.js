import { FormattedMessage, FormattedNumber } from "react-intl";
import Regulations from "../../utils/regulations";

// Complaints filed with regulators through the service, counted by hand on
// 23 December 2026. Update it when the count is refreshed.
const COMPLAINTS_FILED = 3121;

// The service's own record, shown on the home page and the About page:
// requests and complaints sent through it, the organizations it can reach and
// the laws it supports. The request total is live (see utils/requestTotal);
// its row is left out when it cannot be read, so neither page ever shows a
// figure that is not the service's own.
export function serviceFigures(totalRequests) {
  return [
    totalRequests && {
      number: <FormattedNumber value={totalRequests} />,
      text: <FormattedMessage id="hero.statRequests" defaultMessage="requests sent to organizations" />,
    },
    {
      number: <FormattedNumber value={COMPLAINTS_FILED} />,
      text: <FormattedMessage id="hero.statComplaints" defaultMessage="complaints filed with regulators" />,
    },
    {
      number: <FormattedMessage id="about.stat3Number" defaultMessage="41,000+" />,
      text: <FormattedMessage id="hero.statOrgs" defaultMessage="organizations you can contact" />,
    },
    {
      number: <FormattedNumber value={Object.keys(Regulations).length} />,
      text: <FormattedMessage id="hero.statLaws" defaultMessage="data protection laws supported" />,
    },
  ].filter(Boolean);
}
