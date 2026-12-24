import { FormattedMessage } from "react-intl";

export const Headline = (
  <FormattedMessage
    id="personalInfoForm.headline"
    defaultMessage="Fill in the form. You review the email before anything is sent."
    values={{
      a: txt => (<a target="_blank" href="/#faq">{txt}</a>),
    }}
  />
);

export const CompanyNameLabelText = (
  <FormattedMessage id="personalInfoForm.companyNameLabel" defaultMessage="Organization name" />
);

export const CompanyNameHelperText = (
  <FormattedMessage
    id="personalInfoForm.companyNameHelper"
    defaultMessage="The organization you want to contact."
  />
);

export const CompanyDomainLabelText = (
  <FormattedMessage id="personalInfoForm.companyDomainLabel" defaultMessage="Organization website" />
);

export const CompanyDomainHelperText = (
  <FormattedMessage
    id="personalInfoForm.companyDomainHelper"
    defaultMessage="The address only, for example facebook.com."
  />
);

export const CompanyEmailLabelText = (
  <FormattedMessage
    id="personalInfoForm.companyEmailLabel"
    defaultMessage="Organization privacy email"
  />
);

export const CompanyEmailHelperText = (
  <FormattedMessage
    id="personalInfoForm.compnayEmailHelper"
    defaultMessage="The address that handles privacy or legal requests. It is usually in the organization's privacy policy or on its contact page."
  />
);

export const NameLabelText = (
  <FormattedMessage id="personalInfoForm.nameLabel" defaultMessage="Full name" />
);

export const NameHelperText = (
  <FormattedMessage
    id="personalInfoForm.nameHelper"
    defaultMessage="The organization uses it to find your account."
  />
);

export const IdentifyingInfoLabelText = (
  <FormattedMessage
    id="personalInfoForm.identifyingInfoLabel"
    defaultMessage="Other details that identify you (optional)"
  />
);

export const IdentifyingInfoHelperText = (
  <FormattedMessage
    id="personalInfoForm.IdentifyingInfoHelper"
    defaultMessage="A username, customer ID or account number helps the organization find your data. <strong>Never give your password, or anything the organization does not already know about you.</strong>"
    values = {{
      strong: txt => (<strong key="identifying-info-warning">{txt}</strong>),
    }}
  />
);

export const FollowUpLabelText = (
  <FormattedMessage
    id="personalInfoForm.FollowUpLabel"
    defaultMessage="Turn on Smart Follow-up?"
  />
);

export const YesFollowUpLabelText = (
  <FormattedMessage
    id="personalInfoForm.YesFollowUpLabel"
    defaultMessage="Yes, email me when it is time to act"
  />
);

export const NoFollowUpLabelText = (
  <FormattedMessage
    id="personalInfoForm.NoFollowUpLabel"
    defaultMessage="No, I will keep track myself"
  />
);

export const FollowUpDetailsText = (
  <FormattedMessage
    id="personalInfoForm.FollowUpDetails"
    defaultMessage="We email you when it is time to act. You then choose whether to send a reminder or to complain to the regulator."
  />
);

export const FollowUpDetailsTextWarning = (
  <FormattedMessage
    id="personalInfoForm.FollowUpDetailsWarning"
    defaultMessage="<strong>If you choose yes, you agree that we store your email address, your name and the text of your request emails. We receive them because the request email is copied (CC) to a special address of ours. We delete all of it within 120 days unless you tell us otherwise, and you can delete it yourself at any time.</strong>"
    values = {{
      strong: chunks => (<strong key="followup-details-warning">{chunks}</strong>),
    }}
  />
);

export const SubmitButtonText = (
  <FormattedMessage id="personalInfoForm.sendButton" defaultMessage="Review and send" />
);

export const RegulationTypeText = (
  <FormattedMessage
    id="personalInfoForm.regulationType"
    defaultMessage="Law"
  />
);

export const RegulationTypeHelperText = (
  <FormattedMessage
    id="personalInfoForm.regulationTypeHelper"
    defaultMessage="Choose the one for where you live, unless you have a reason to use another."
  />
);

export const RequestTypeLabelText = (
  <FormattedMessage
    id="personalInfoForm.requestTypeLabelText"
    defaultMessage="Request type"
  />
);

export const DeletionRequestLabelText = (
  <FormattedMessage
    id="personalInfoForm.deletionRequestLabelText"
    defaultMessage="Delete my data"
  />
);

export const AccessRequestLabelText = (
  <FormattedMessage
    id="personalInfoForm.accessRequestLabelText"
    defaultMessage="Send me a copy of my data"
  />
);

export const supportButtonCTA = (
  <FormattedMessage
    id="personalInfoForm.supportButtonCTA"
    defaultMessage="Support"
  />
);
