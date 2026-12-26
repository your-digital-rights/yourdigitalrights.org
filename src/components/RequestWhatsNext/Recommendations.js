import { FormattedMessage } from "react-intl";
import Regulations from "../../utils/regulations";
import RegulationExceptions from "../../utils/regulationExceptions";
import capitalize from "../../utils/capitalize";

const Recommendations = ({  requestItem, days, selectedCompany, status }) => {
  const regulation = Regulations[requestItem.regulationType];
  const timeLimit = regulation.timeLimit;
  const requestType = regulation.requestTypes[requestItem.requestType];
  const companyName = capitalize(selectedCompany.name);
  let action = <FormattedMessage id="request.next.selectTheOptions1" defaultMessage="Your options:"/>;
  let reply = [];
  if (requestItem.escalationEmailSentAt && status !== "SUCCESS") { // escalation email sent, and status is not success.
    reply.push(       
      <strong>
        <FormattedMessage
          id="request.next.escalatedAndNoSuccess"
          defaultMessage="Your complaint is with the {dpaLong} ({dpaShort}). From here, deal with them directly. This is as far as we can take it."
            values={{
              dpaLong: regulation.dpa.longName,
              dpaShort: regulation.dpa.shortName,
            }}
        />
      </strong>       
    );    
    action = <FormattedMessage id="request.next.selectTheOptions2" defaultMessage="If you want to do more:"/>;
  } else { // escalation email not sent
    if (status === "NO_REPLY") {
      reply.push(              
        <FormattedMessage
          id="request.next.organizationsHaveXDays"
          defaultMessage="Under the {regulationType}, organizations have {timeLimit} days to reply."
            values={{
              regulationType: regulation.displayName,
              timeLimit: timeLimit,
            }}
        />
      );      
      if (days.sinceRequest < timeLimit) {
        reply.push(              
          <strong>
          <FormattedMessage
            id="request.next.waitUntilXDays"
            defaultMessage="We recommend waiting. The organization still has time to reply within its {timeLimit} days."
            values={{
              timeLimit: timeLimit,
            }}
          />
          </strong>
        );
        action = <FormattedMessage id="request.next.selectTheOptions3" defaultMessage="If you would rather not wait:"/>;
      } else { // over first time limit
        if (requestItem.reminderEmailSentAt) { // reminder sent
          if (days.sinceRequest < timeLimit*2) { // under 2nd time limit
            reply.push(              
              <strong>
                <FormattedMessage
                  id="request.next.waitUntilXDaysAfterReminder"
                  defaultMessage="We recommend waiting. Give the organization until {timeLimit} days after your original request to act on your reminder."
                  values={{
                    timeLimit: timeLimit*2,
                  }}
                />
              </strong>
            );
            action = <FormattedMessage id="request.next.selectTheOptions3" defaultMessage="If you would rather not wait:"/>;
          } else { // reminder sent, over 2nd time limit 
            reply.push( 
              <strong>
                <FormattedMessage
                  id="request.next.escalateToAuthorityNoReply"
                  defaultMessage="We recommend complaining to the regulator, the {authorityLong} ({authorityShort})."
                  values={{
                    authorityLong: regulation.dpa.longName,
                    authorityShort: regulation.dpa.shortName,
                  }}
                />
              </strong>
            );
          }
        } else { // reminder email not sent
          if (days.sinceRequest < timeLimit*2) {
            reply.push(
              <strong>
                <FormattedMessage 
                  id="request.next.sendAReminderEmail" 
                  defaultMessage="We recommend sending a reminder. The deadline has passed." 
                />
              </strong>
            )
          } else { // over time limit * 2
            reply.push(
              <strong>
                <FormattedMessage
                  id="request.next.escalateToAuthorityNoReply"
                  defaultMessage="We recommend complaining to the regulator, the {authorityLong} ({authorityShort})."
                  values={{
                    authorityLong: regulation.dpa.longName,
                    authorityShort: regulation.dpa.shortName,
                  }}
                />
              </strong>
            )
          }
        }
      }
    } else if (status === "DECLINED") {
      reply.push(
        <FormattedMessage 
          id="request.next.circumstancesToDecline" 
          defaultMessage="The law allows an organization to refuse in a few cases." 
        />
      )
      if (requestItem.requestType == 'DELETION') {
        reply.push(<span>{RegulationExceptions[requestItem.regulationType]}</span>);
      }
      reply.push(
        <a href={ requestType.exceptionURL } target="_blank" rel="noreferrer noopener">
          <FormattedMessage 
            id="request.next.findOutMore" 
            defaultMessage="Read about these cases" 
          />
        </a>
      )
      action = <FormattedMessage id="request.next.selectTheOptions2" defaultMessage="If you want to do more:"/>;
    } else if (status === "PARTIAL") {
      reply.push(
        <strong>
          <FormattedMessage
            id="request.next.escalateToAuthorityPartial"
            defaultMessage="If you think {companyName} should have done everything you asked, we recommend complaining to the {authorityLong} ({authorityShort})."
            values={{
              authorityLong: regulation.dpa.longName,
              authorityShort: regulation.dpa.shortName,
              companyName: companyName,
            }}
          />
        </strong>
      );
    } else if (status === "SUCCESS") {
      reply.push(
        <strong>
          <FormattedMessage
            id="request.success"
            defaultMessage="{companyName} did what you asked. We delete the data we hold about this request within 120 days of the day you sent it. You can also <a>delete it now</a>."
            values={{
              companyName: companyName,
              a: txt => (<a href={`/r/${requestItem.id}/delete`}>{txt}</a>),
            }}
          />
        </strong>
      );
      action = "";
    }
  }
  return (
    <div className="flex max-w-[66ch] flex-col gap-3 text-[1.0625rem] leading-relaxed text-ink-2 [&_strong]:font-bold [&_strong]:text-ink [&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px]">
      {reply.map((r, i) => {
        return <p key={i}>{r}</p>
      })}
      {action && <p>{action}</p>}
    </div>
  );
};
export default Recommendations;
