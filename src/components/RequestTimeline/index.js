import { Container } from "../Report";
import { FormattedMessage, FormattedDate} from 'react-intl'

const Timeline = ({ requestItem, days }) => {
  const completionRatio = Math.min(days.sinceRequest / (days.reminderTimeLimit * 2), 1);
  const sent = typeof requestItem.requestEmailSentAt !== 'undefined';

  return (
    <section id="requestTimeline" className="bg-surface py-10 md:py-12">
      <Container>
        <h2 className="report-title px-0">
          <FormattedMessage
            id="request.timeline.requestTimeline"
            defaultMessage="Timeline"
          />
        </h2>
        {sent && (
          <div className="relative mb-2 mt-12 h-1.5 bg-rule-soft" aria-hidden="true">
            <div
              className="absolute inset-y-0 left-0 bg-brand transition-[width] duration-700 ease-out-expo"
              style={{ width: `${completionRatio * 100}%` }}
            />
            <span className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-ink" />
            <span
              className="absolute bottom-full mb-2 -translate-x-1/2 whitespace-nowrap bg-brand px-2 py-0.5 text-sm font-bold tabular-nums text-brand-on"
              style={{ left: `${completionRatio * 100}%` }}
            >
              {Math.floor(days.sinceRequest)}
            </span>
          </div>
        )}
        <ol className="grid grid-cols-3 gap-4 text-left [&>li:nth-child(2)]:text-center [&>li:nth-child(3)]:text-right">
          {typeof requestItem.requestEmailSentAt === 'undefined' && (
            <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
              <FormattedMessage id="request.timeline.requestNotSent" defaultMessage="Request not sent" />
            </li> 
          )}
          {typeof requestItem.requestEmailSentAt !== 'undefined' && (
          <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
            <FormattedMessage id="request.timeline.requestSent" defaultMessage="Request sent" />
            <br />
            <FormattedMessage 
                id="request.timeline.sinceRequestDays" 
                defaultMessage="{days, plural, =0 {today} one {yesterday} other {# days ago}}"
                values={{ days: days.sinceRequest }}
            />
          </li>
          )}
          {typeof days.sinceReminder === 'number' && (
            <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
                            <FormattedMessage 
                id="request.timeline.reminderSent" 
                defaultMessage="Reminder sent" 
              />
              <br />
              <FormattedMessage 
                id="request.timeline.sinceReminderDays" 
                defaultMessage="{days, plural, =0 {today} one {yesterday} other {# days ago}}"
                values={{ days: days.sinceReminder }} 
              />              
            </li>
          )}
          {typeof days.sinceReminder !== 'number' && days.toReminder >= 0 && (
            <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
                            <FormattedMessage 
                id="request.timeline.sendReminder" 
                defaultMessage="Send a reminder"
              />
              <br />
              <FormattedMessage 
                id="request.timeline.sendReminderDays" 
                defaultMessage="{days, plural, =0 {today} one {tomorrow} other {in # days}}"
                values={{ days: days.toReminder }} 
              />
            </li>
          )}
          {typeof days.sinceReminder !== 'number' && days.toReminder < 0 && (
            <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
                            <FormattedMessage 
                id="request.timeline.sendReminder" 
                defaultMessage="Send a reminder"
              />
            </li>
          )}          
          {typeof days.sinceEscalation === 'number' && (
            <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
              <FormattedMessage 
                id="request.timeline.sendEscalation" 
                defaultMessage="Complaint sent" 
              />
              <br />
              <FormattedMessage 
                id="request.timeline.sinceEscalationDays" 
                defaultMessage="{days, plural, =0 {today} one {yesterday} other {# days ago}}"
                values={{ days: days.sinceEscalation }} 
              />  
            </li>
          )}
          {typeof days.sinceEscalation !== 'number' && days.toEscalation >= 0 && (
            <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
              <FormattedMessage 
                id="request.timeline.esclateTo" 
                defaultMessage="Complain to the regulator" 
              />
              <br />
              <FormattedMessage 
                id="request.timeline.sendEscalationDays" 
                defaultMessage="{days, plural, =0 {today} one {tomorrow} other {in # days}}"
                values={{ days: days.toEscalation }} 
              />
            </li>
          )}
          {typeof days.sinceEscalation !== 'number' && days.toEscalation < 0 && (
            <li className="min-w-0 hyphens-auto break-words border-t border-rule pt-3 text-[0.9375rem] leading-snug text-ink-2 first:font-bold first:text-ink">
              <FormattedMessage 
                id="request.timeline.esclateTo" 
                defaultMessage="Complain to the regulator" 
              />
            </li>
          )}          
        </ol>
      </Container>
    </section>
  );
};
export default Timeline;
