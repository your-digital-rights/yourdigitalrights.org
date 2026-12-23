import { FormattedMessage } from "react-intl";
import Subscribe from "../Subscribe";
import tracking from "../../utils/tracking";
import { 
  ThanksTitleText, 
  ThanksCopyPart1Email,
  ThanksCopyPart1Copy, 
  ThanksRequestTypeDelete,
  ThanksRequestTypeAccess
} from "./text";
import {useIntl} from 'react-intl';
import Regulations from "../../utils/regulations";
import { Container } from "../Report";
import DeadlineSeal from "../OrgHero/DeadlineSeal";
import DropPromo from "../DropPromo";

const ThanksMessage = (props) => {
  const intl = useIntl();
  let { requestType, regulationType, selectedActionName } = props;
  let requestTypeText = (requestType == "DELETION") ? ThanksRequestTypeDelete : ThanksRequestTypeAccess;
  let ThanksCopyPart1 = (selectedActionName == "Copy") ? ThanksCopyPart1Copy : ThanksCopyPart1Email;
  let replyTimeText = regulationType ? intl.formatMessage({
      id: "thankyou.howLongToReply",
      defaultMessage: "Organizations have {days} to comply, and may request additional information in order to verify your identity.",
    },
    {
      days: (<em>{Regulations[regulationType].timeLimit} days</em>),
    }
  ) : "";

  let hide = () => {
    tracking.trackFindAnotherOrg();
    props.hideThanks();
  };

  const trackDonate = (type) => {
    tracking.trackDonate(type, "Thank You Component");
  };

  const trackWebExtension = (brower) => {
    tracking.trackWebExtension(brower, "Thank You Component");
  };

  return (
    <div id="ThanksMessage">
      <section className="pb-14 pt-10 md:pb-20 md:pt-14">
        <Container className="grid gap-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-8">
            <h1
              id="ThanksMessageTitle"
              className="text-[2.75rem] font-black leading-none tracking-[-0.02em] text-brand md:text-[4rem]"
            >
              {ThanksTitleText}
            </h1>
            <p
              id="ThanksMessageText"
              className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-2 md:text-[1.1875rem] [&_em]:font-bold [&_em]:not-italic [&_em]:text-ink"
            >
              {requestTypeText}{" "}{ThanksCopyPart1}{" "}{replyTimeText}
            </p>
            <p className="report-section mt-8 max-w-[60ch] pt-4 text-[1.0625rem] leading-relaxed text-ink-2 [&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px]">
              <FormattedMessage
                id="thankyou.donation"
                defaultMessage="Help us keep this service free by <a>making a donation</a> to help ensure our long-term financial stability and independence."
                values={{
                  a: txt => ( <a rel="noreferrer noopener" href="https://opencollective.com/consciousdigital" target="_blank">{txt}</a>),
                }}
              />
            </p>
          </div>
          {regulationType && Regulations[regulationType] && (
            <div className="md:col-span-3 md:col-start-10 md:flex md:justify-end">
              <DeadlineSeal regulationType={regulationType} />
            </div>
          )}
        </Container>
      </section>
      <DropPromo />
      <Subscribe/>
    </div>
  );
};

export default ThanksMessage;
