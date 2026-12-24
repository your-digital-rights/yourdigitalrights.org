import { useState } from "react";
import { FormattedMessage } from "react-intl";
import {FormattedDate} from 'react-intl'
import { ChevronDownIcon } from "lucide-react";
import { cn } from "cn";
import Regulations from "../../utils/regulations";
import { FactRow, ReportSection } from "../Report";

// One sent email, folded by default. The text stays in the page while folded.
function EmailRecord({ id, open, onToggle, showLabel, hideLabel, subject, content }) {
  const panelId = `${id}-content`;
  return (
    <div className="border-t border-rule">
      <button
        type="button"
        id={id}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 py-2 text-left text-base font-bold text-brand hover:text-brand-hover"
      >
        {open ? hideLabel : showLabel}
        <ChevronDownIcon aria-hidden="true" className={cn("size-5 transition-transform duration-300 ease-out-expo", open && "rotate-180")} />
      </button>
      <div id={panelId} className={cn(open ? "pb-5" : "h-0 overflow-hidden")}>
        <div className="border border-rule bg-paper p-5">
          <h3 className="text-base font-bold text-ink">{subject}</h3>
          <p
            className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2"
            dangerouslySetInnerHTML={{ __html: (content || "").replace(/\n/g, '<br>') }}
          />
        </div>
      </div>
    </div>
  );
}

const Timeline = ({ intl, requestItem, days, selectedCompany, status }) => {
  const [showRequestEmail, setShowRequestEmail] = useState(false);
  const [showReminderEmail, showReminderEmailEmail] = useState(false);
  const [showEscalationEmail, showEscalationEmailEmail] = useState(false);
  const regulationType = Regulations[requestItem.regulationType].longName;
  const requestType = requestItem.requestType === "DELETION"
    ? <FormattedMessage id="request.details.typeDeletion" defaultMessage="Deletion" />
    : <FormattedMessage id="request.details.typeAccess" defaultMessage="Access" />;

  return (
    <ReportSection
      id="requestDetails"
      className="mt-12"
      title={<FormattedMessage id="request.details.header" defaultMessage="Request details" />}
    >
      {requestItem.requestEmailTo ? (
        <div className="max-w-[52rem]">
          <dl>
            <FactRow label={<FormattedMessage id="request.details.type" defaultMessage="Request type" />}>{ requestType }</FactRow>
            <FactRow label={<FormattedMessage id="request.details.regulation" defaultMessage="Law" />}>{ regulationType }</FactRow>
            <FactRow label={<FormattedMessage id="request.details.name" defaultMessage="Requested by" />}>{ requestItem.name }</FactRow>
            <FactRow label={<FormattedMessage id="request.details.organization" defaultMessage="Sent to" />}>{ requestItem.companyName }</FactRow>
            <FactRow label={<FormattedMessage id="request.details.date" defaultMessage="Request sent" />}><FormattedDate value={requestItem.requestEmailSentAt} /></FactRow>
            <FactRow label={<FormattedMessage id="request.details.sentTo" defaultMessage="Sent to (email)" />}>{ requestItem.requestEmailTo }</FactRow>
            {requestItem.reminderEmailSentAt && (
              <FactRow label={<FormattedMessage id="request.details.reminderDate" defaultMessage="Reminder sent" />}><FormattedDate value={requestItem.reminderEmailSentAt} /></FactRow>
            )}
            {requestItem.escalationEmailSentAt && (
              <FactRow label={<FormattedMessage id="request.details.escalationDate" defaultMessage="Complaint sent" />}><FormattedDate value={requestItem.escalationEmailSentAt} /></FactRow>
            )}
          </dl>
          <EmailRecord
            id="requestEmail"
            open={showRequestEmail}
            onToggle={() => setShowRequestEmail(!showRequestEmail)}
            showLabel={<FormattedMessage id="request.details.show.request" defaultMessage="Show the request email" />}
            hideLabel={<FormattedMessage id="request.details.hide.request" defaultMessage="Hide the request email" />}
            subject={requestItem.requestEmailSubject}
            content={requestItem.requestEmailContent}
          />
          {requestItem.reminderEmailSentAt && (
            <EmailRecord
              id="reminderEmail"
              open={showReminderEmail}
              onToggle={() => showReminderEmailEmail(!showReminderEmail)}
              showLabel={<FormattedMessage id="request.details.show.reminder" defaultMessage="Show the reminder email" />}
              hideLabel={<FormattedMessage id="request.details.hide.reminder" defaultMessage="Hide the reminder email" />}
              subject={requestItem.reminderEmailSubject}
              content={requestItem.reminderEmailContent}
            />
          )}
          {requestItem.escalationEmailSentAt && (
            <EmailRecord
              id="escalationEmail"
              open={showEscalationEmail}
              onToggle={() => showEscalationEmailEmail(!showEscalationEmail)}
              showLabel={<FormattedMessage id="request.details.show.escalation" defaultMessage="Show the complaint email" />}
              hideLabel={<FormattedMessage id="request.details.hide.escalation" defaultMessage="Hide the complaint email" />}
              subject={requestItem.escalationEmailSubject}
              content={requestItem.escalationEmailContent}
            />
          )}
        </div>
      ) : (
        <p className="pt-2 text-[1.0625rem] text-ink-2">
          <FormattedMessage id="request.details.nowDetails" defaultMessage="Nothing to show yet. Send the request email, then refresh this page." />
        </p>
      )}
    </ReportSection>
  );
}
export default Timeline;
