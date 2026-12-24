import { FormattedMessage } from "react-intl";

const Title = <FormattedMessage id="howItWorks.title" defaultMessage="How it works" />;

const TitleImgAlt = (
  <FormattedMessage
    id="howItWorks.imgAlt"
    defaultMessage="A graphic representing the user interface"
  />
);

const SearchTitle = (
  <FormattedMessage id="howItWorks.searchTitle" defaultMessage="Search." />
);

const SearchBody = (
  <FormattedMessage
    id="howItWorks.search"
    defaultMessage="Find the organization that holds your data."
  />
);

const FillInTitle = (
  <FormattedMessage id="howItWorks.sendTitle" defaultMessage="Send." />
);

const FillInBody = (
  <FormattedMessage
    id="howItWorks.send"
    defaultMessage="Fill in a short form. We write the legal request, and it opens in your own email, ready to send."
  />
);

const SendTitle = <FormattedMessage id="howItWorks.followUpTitle" defaultMessage="Follow up." />;

const SendBody = (
  <FormattedMessage
    id="howItWorks.followUp"
    defaultMessage="Turn on Smart Follow-up and we email you when it is time to send a reminder or complain to the regulator."
  />
);

const YourDataTitle = (
  <FormattedMessage
    id="howItWorks.yourDataTitle"
    defaultMessage="The law is on your side"
  />
);

const YourDataBody = (
  <FormattedMessage
    id="howItWorks.yourData"
    defaultMessage="Data protection laws require organizations to delete your data, or give you a copy, when you ask. They have a fixed number of days to comply and can be fined if they do not."
  />
);

const WhyTitle = (
  <FormattedMessage id="howItWorks.whyTitle" defaultMessage="Who runs this" />
);

const WhyBody = (
  <FormattedMessage
    id="howItWorks.whyBody"
    defaultMessage="<cd>Conscious Digital</cd>, a registered nonprofit. The service is free and open source, and it is funded by <donations>donations</donations>. Your request goes from your own email, so we never see it unless you turn on Smart Follow-up."
    values={{
      cd: txt => (
        <a key="howitworks-conscious-digital-link" target="_blank" href="https://consciousdigital.org">
          {txt}
        </a>
      ),
      donations: txt => (
        <a key="howitworks-donations-link" href="https://opencollective.com/consciousdigital" target="_blank">
          {txt}
        </a>
      ),
    }}
  />
);

export {
  Title,
  TitleImgAlt,
  SearchTitle,
  SearchBody,
  FillInBody,
  FillInTitle,
  SendBody,
  SendTitle,
  YourDataTitle,
  YourDataBody,
  WhyTitle,
  WhyBody,
};
