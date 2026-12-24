import { FormattedMessage } from "react-intl";
import Subscribe from "../Subscribe";
import tracking from "../../utils/tracking";
import { ThanksTitleText, ThanksText } from "./text";
import Regulations from "../../utils/regulations";
import { Container } from "../Report";
import DeadlineSeal from "../OrgHero/DeadlineSeal";
import DropPromo from "../DropPromo";

const ThanksMessage = (props) => {
  let { requestType, regulationType, selectedActionName } = props;
  const action = (selectedActionName == "Copy") ? "copy" : "email";
  const type = (requestType == "DELETION") ? "deletion" : "access";
  const regulation = regulationType ? Regulations[regulationType] : null;
  const replyTimeText = regulation ? (
    <FormattedMessage
      id="thankyou.howLongToReply"
      defaultMessage="The organization has <em>{days, plural, one {# day} other {# days}}</em> to comply. It may first ask you to confirm who you are."
      values={{
        days: regulation.timeLimit,
        em: txt => <em>{txt}</em>,
      }}
    />
  ) : null;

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
              {ThanksText[action][type]}{" "}{replyTimeText}
            </p>
            <p className="report-section mt-8 max-w-[60ch] pt-4 text-[1.0625rem] leading-relaxed text-ink-2 [&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-[3px]">
              <FormattedMessage
                id="thankyou.donation"
                defaultMessage="Thank you for using YourDigitalRights.org. It is free because people donate. If it helped you, <a>make a donation</a>."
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
