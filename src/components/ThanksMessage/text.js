import { FormattedMessage } from "react-intl";

export const ThanksTitleText = (
  <FormattedMessage id="thankyou.title" defaultMessage="One step left: press Send" />
);

// One whole sentence per case, so each can be translated as a sentence.
export const ThanksText = {
  email: {
    deletion: (
      <FormattedMessage
        id="thankyou.emailDeletion"
        defaultMessage="Your deletion request has opened in your email app. Read it through and press Send. Nothing has gone out yet."
      />
    ),
    access: (
      <FormattedMessage
        id="thankyou.emailAccess"
        defaultMessage="Your access request has opened in your email app. Read it through and press Send. Nothing has gone out yet."
      />
    ),
  },
  copy: {
    deletion: (
      <FormattedMessage
        id="thankyou.copyDeletion"
        defaultMessage="Your deletion request is copied. Paste it into a new email, read it through and press Send."
      />
    ),
    access: (
      <FormattedMessage
        id="thankyou.copyAccess"
        defaultMessage="Your access request is copied. Paste it into a new email, read it through and press Send."
      />
    ),
  },
};

export const FindCompanyText = (
  <FormattedMessage
    id="thankyou.findCompany"
    defaultMessage="Find another organization"
  />
);