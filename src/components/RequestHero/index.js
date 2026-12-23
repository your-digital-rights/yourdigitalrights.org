import { Component } from "react";
import { FormattedMessage } from "react-intl";
import fetch from "isomorphic-fetch";
import { cn } from "cn";
import { Container } from "../Report";
import DeadlineSeal from "../OrgHero/DeadlineSeal";
import tracking from "../../utils/tracking";
import Regulations from "../../utils/regulations";

class Hero extends Component {
  constructor(props) {
    super(props);
  }

  updateStatus(newStatus) {
    const oldStatus = this.props.status;
  
    // Optimistically assume the status update will succeed
    this.props.setStatus(newStatus);

    fetch(`/api/status?uuid=${this.props.requestItem.id}&status=${newStatus}`, {
    }).then((response) => {
      if (!response.ok) {
        // If the status didn't update, revert it back
        this.props.setStatus(oldStatus);
      } 
      else {
        tracking.trackRequestStatusChange(newStatus);
      }
    });
  }
  
  renderStatusText() {
    const { requestItem, selectedCompany, status } = this.props;
    if (typeof requestItem.requestEmailSentAt === 'undefined') {
      return <FormattedMessage id="request.hero.requestNotSent" defaultMessage="please send the request email, then refresh this page." />;
    }
    const values = { companyName: selectedCompany.name };
    if (status === "SUCCESS") {
      return <FormattedMessage id="request.hero.handledRequest" defaultMessage="{companyName} handled your request successfuly." values={values} />;
    }
    if (status === "PARTIAL") {
      return <FormattedMessage id="request.hero.partiallyHandled" defaultMessage="{companyName} handled your request partially." values={values} />;
    }
    if (status === "DECLINED") {
      return <FormattedMessage id="request.hero.declinedRequest" defaultMessage="{companyName} declined your request." values={values} />;
    }
    return <FormattedMessage id="request.hero.didNotReply" defaultMessage="{companyName} did not reply yet." values={values} />;
  }

  render() {
    const { requestItem, selectedCompany, status } = this.props;
    const requestType = Regulations[requestItem.regulationType].requestTypes[requestItem.requestType].name;
    const statuses = [
      ["SUCCESS", <FormattedMessage key="s" id="request.hero.handledSuccessfully" defaultMessage="Handled successfully" />],
      ["PARTIAL", <FormattedMessage key="p" id="request.hero.handledPartially" defaultMessage="Handled partially" />],
      ["DECLINED", <FormattedMessage key="d" id="request.hero.declined" defaultMessage="Declined" />],
      ["NO_REPLY", <FormattedMessage key="n" id="request.hero.noReply" defaultMessage="No reply" />],
    ];
    const row = "grid grid-cols-[minmax(7.5rem,32%)_1fr] gap-4 border-t border-rule py-2.5";

    return (
      <section id="requestHero" className="pb-10 pt-8 md:pb-12 md:pt-12">
        <Container className="grid gap-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-9">
            <h1 className="max-w-[24ch] text-[2.25rem] font-black leading-[1.04] tracking-[-0.015em] text-brand md:text-[2.875rem]">
              <FormattedMessage
                id="request.hero.header"
                defaultMessage="Your data {requestType} request to {companyName} "
                values={{
                  requestType: requestType,
                  companyName: selectedCompany.name,
                }}
              />
            </h1>
            <div className="report-section mt-6 max-w-[44rem] text-base">
              <div className={row}>
                <strong className="font-normal text-ink-3">
                  <FormattedMessage id="request.hero.domainTitle" defaultMessage="Domain:" />
                </strong>
                <span className="text-ink">
                  <FormattedMessage id="request.hero.reference" defaultMessage="{ref}" values={{ ref: selectedCompany.url }} />
                </span>
              </div>
              <div className={row}>
                <strong className="font-normal text-ink-3">
                  <FormattedMessage id="request.hero.referenceTitle" defaultMessage="Reference:" />
                </strong>
                <span className="font-semibold text-ink">
                  <FormattedMessage id="request.hero.reference" defaultMessage="{ref}" values={{ ref: requestItem.id.split("-")[0] }} />
                </span>
              </div>
              <div className={cn(row, "border-b")}>
                <strong className="font-normal text-ink-3">
                  <FormattedMessage id="request.hero.requestStatus" defaultMessage="Request Status:" />
                </strong>
                <span className="font-bold text-ink" aria-live="polite">{this.renderStatusText()}</span>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Request Status">
              {statuses.map(([value, label]) => (
                <li key={value}>
                  <button
                    type="button"
                    aria-pressed={status === value}
                    onClick={() => this.updateStatus(value)}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center border px-4 text-[0.9375rem] font-bold transition-colors duration-150",
                      status === value
                        ? "border-ink bg-ink text-surface"
                        : "border-ink bg-surface text-ink hover:bg-brand-tint"
                    )}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3 md:flex md:justify-end">
            <DeadlineSeal regulationType={requestItem.regulationType} />
          </div>
        </Container>
      </section>
    );
  }
};
export default Hero;
