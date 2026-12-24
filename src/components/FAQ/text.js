import { FormattedMessage } from "react-intl";
import Regulations from "../../utils/regulations";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const Title = (
  <FormattedMessage id="faq.title" defaultMessage="Questions and answers" />
);

export default [
  {
    heading: (
      <FormattedMessage
        id="faq.heading.YDR"
        defaultMessage="What is YourDigitalRights.org?"
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.YDR.1"
        defaultMessage="A free service for getting organizations to delete your personal data or send you a copy of it. Data protection laws give you both rights. We write the request for you, and we can help you follow up if the organization does not comply."
      />
    ],
  },
  {   
    heading: (
      <FormattedMessage
        id="faq.heading.data-protection"
        defaultMessage="What are data protection laws?"
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.data-protection.1"
        defaultMessage="Laws that set rules for how organizations handle your personal data and give you rights over it, such as the right to have it deleted or to get a copy. Many countries have one. Some protect you more than others."
      />
    ],
  },
  {   
    heading: (
      <FormattedMessage
        id="faq.heading.regulations"
        defaultMessage="Which laws do you support?"
      />
    ),
    body: [
      <div key="table" className="-mx-1 overflow-x-auto border-t-[3px] border-ink">
        <Table aria-label="regulation table" className="text-base">
          <TableHeader>
            <TableRow>
              <TableHead><FormattedMessage id="faq.body.regulations.location" defaultMessage="Where"/></TableHead>
              <TableHead><FormattedMessage id="faq.body.regulations.short-name" defaultMessage="Short name"/></TableHead>
              <TableHead><FormattedMessage id="faq.body.regulations.name" defaultMessage="Law"/></TableHead>
              <TableHead className="hidden md:table-cell"><FormattedMessage id="faq.body.regulations.timelimit" defaultMessage="Time to reply"/></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            { Object.keys(Regulations).sort().map((key) =>
              <TableRow key={key}>
                <TableCell>{Regulations[key].geography}</TableCell>
                <TableCell><a rel="noreferrer noopener" href={Regulations[key].regulationURL} target="_blank">{Regulations[key].displayName}</a></TableCell>
                <TableCell className="whitespace-normal">{Regulations[key].longName}</TableCell>
                <TableCell className="hidden md:table-cell"><FormattedMessage id="faq.body.regulations.days" defaultMessage="{days, plural, one {# day} other {# days}}" values={{ days: Regulations[key].timeLimit }} /></TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>,
      <FormattedMessage
        id="faq.body.regulations.1"
        defaultMessage="<a>Contact us</a> if you want to help add another law."
        values={{
          a: txt => (
            <a
              key="faq-regulations-contact-link"
              href="mailto:info@yourdigitalrights.org?subject=I'd like to help implement a new regulation"
            >
              {txt}
            </a>
          ),
        }}
    />,
    ],    
  },  
  {    
    heading: (
      <FormattedMessage
        id="faq.heading.requests"
        defaultMessage="What can I request?"
      />
    ),
    body: [
      {
        item: (
          <FormattedMessage id="faq.body.requests.1" 
          defaultMessage="Two things:" />
        ),
        subItems: [
          <FormattedMessage
            id="faq.body.requests.1.1"
            defaultMessage="A <b>deletion request</b> (also called an erasure or right to be forgotten request) asks an organization to delete your personal data."
            values={{
              b: txt => (<strong key="faq-requests-delete-strong">{txt}</strong>),
            }}
          />,
          <FormattedMessage
            id="faq.body.requests.1.2"
            defaultMessage="An <b>access request</b> (also called a subject access request) asks an organization for a copy of your personal data."
            values={{
              b: txt => (<strong key="faq-requests-access-strong">{txt}</strong>),
            }}
          />,
        ],
      },     
    ],
  },
  {
    heading: (
      <FormattedMessage 
        id="faq.heading.how" 
        defaultMessage="How does the service work?" 
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.how.1"
        defaultMessage="Pick an organization and fill in a short form. We write a request email addressed to that organization, and it opens in your email app for you to review and send. If you turn on Smart Follow-up, we email you when it is time to send a reminder or to complain to the regulator."
      />,
    ],
  },
  {
    heading: (
      <FormattedMessage
        id="faq.heading.refuse"
        defaultMessage="Can organizations say no?"
      />
    ),
    body: [
      {
        item: (
          <FormattedMessage 
          id="faq.body.refuse.1" 
          defaultMessage="Sometimes. The laws allow an organization to refuse a deletion request in a few cases. Check the law that applies to you. Common examples:" />
        ),
        subItems: [
          <FormattedMessage
            id="faq.body.refuse.1.1"
            defaultMessage="The law requires them to keep the data, such as a bank's transaction records."
          />,
          <FormattedMessage
            id="faq.body.refuse.1.2"
            defaultMessage="Freedom of expression and information, including journalism, research, art and literature."
          />,
          <FormattedMessage
            id="faq.body.refuse.1.3"
            defaultMessage="Public health."
          />,
          <FormattedMessage
            id="faq.body.refuse.1.4"
            defaultMessage="A legal claim they need the data for."
          />,
          <FormattedMessage
            id="faq.body.refuse.1.5"
            defaultMessage="Research or archiving in the public interest that deletion would damage."
          />,                    
        ],
      },
    ],
  },
  {
    heading: (
      <FormattedMessage 
        id="faq.heading.escalate" 
        defaultMessage="What if the organization ignores or refuses my request?" 
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.escalate.1"
        defaultMessage="You can complain to the government regulator, and in some places take the organization to court."
      />,
      <FormattedMessage
        id="faq.body.escalate.2"
        defaultMessage="We can help with the first. Turn on Smart Follow-up when you send your request, and we email you when it is time to send a reminder or file a complaint, and help you file it."
      />,
    ],
  },
  {
    heading: (
      <FormattedMessage
        id="faq.heading.verify"
        defaultMessage="The organization asked me to prove who I am. Is that allowed?"
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.verify.1"
        defaultMessage="Yes. Organizations must check that a request really comes from you. Most laws say the check must fit the data: for a forum account, confirming your email address should be enough, while a bank can fairly ask for photo ID."
      />,
      <FormattedMessage
        id="faq.body.verify.2"
        defaultMessage="Your request is sent from your own email, which already gives that basic proof."
      />,
      <FormattedMessage
        id="faq.body.verify.3"
        defaultMessage="The request we write also forbids the organization from using what you send for anything except handling the request."
      />,      
    ],
  },
  {
    heading: (
      <FormattedMessage 
        id="faq.heading.trust" 
        defaultMessage="Who runs this, and can I trust it?" 
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.trust.1"
        defaultMessage="<a>Conscious Digital</a>, a registered nonprofit. The code is <aa>open source</aa>, so anyone can check what it does. People have sent more than 410,000 requests with it."
        values={{
          a: txt => (
            <a
              key="faq-trust-conscious-digital-link"
              rel="noreferrer noopener"
              target="_blank"
              href="https://consciousdigital.org"
            >
              {txt}
            </a>
          ),
          aa: txt => (
            <a
              key="faq-trust-github-link"
              rel="noreferrer noopener"
              target="_blank"
              href="https://github.com/your-digital-rights"
            >
              {txt}
            </a>
          ),
        }}
      />,
      <FormattedMessage
        id="faq.body.trust.2"
        defaultMessage="We are independent: we have no ties to the organizations you contact, we sell nothing to them, and we never sell personal data. We are funded by <a>donations</a>."
        values={{
          a: txt => (
            <a
              key="faq-trust-donations-link"
              rel="noreferrer noopener"
              href="https://opencollective.com/consciousdigital"
              target="_blank"
            >
              {txt}
            </a>
          ),
        }}        
      />,
      <FormattedMessage
        id="faq.body.trust.3"
        defaultMessage="By default the service collects no personal data. If you turn on Smart Follow-up, we store what that needs and delete it after 120 days. See our <a>privacy policy</a>."
        values={{
          a: txt => (<Link key="faq-trust-privacy-link" href="/privacy" target="_blank">{txt}</Link>),
        }}
      />,      
    ],
  },
  {
    heading: (
      <FormattedMessage
        id="faq.heading.new-regulation"
        defaultMessage="My country has a new data protection law. Will you support it?"
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.new-regulation.1"
        defaultMessage="We aim to support every law that gives people the right to delete or get a copy of their data. <a>Contact us</a> to ask for one."
        values={{
          a: txt => (
            <a
              key="faq-new-regulation-contact-link"
              href="mailto:info@yourdigitalrights.org?subject=I'd like to help implement a new regulation"
            >
              {txt}
            </a>
          ),
        }}
      />,
    ],
  },
  {
    heading: (
      <FormattedMessage
        id="faq.heading.contact"
        defaultMessage="How do I contact you?"
      />
    ),
    body: [
      <FormattedMessage
        id="faq.body.contact.1"
        defaultMessage="We cannot help with individual requests or with a particular organization, and we do not reply to those emails."
      />,
      <FormattedMessage
        id="faq.body.contact.2"
        defaultMessage="For anything else, <a>email us</a>."
        values={{
          a: txt => (
            <a key="faq-contact-email-link" target="_blank" href="mailto:info@yourdigitalrights.org">
              {txt}
            </a>
          ),
        }}        
      />,
    ],
  },
  {
    heading: (
      <FormattedMessage
        id="faq.heading.contribute"
        defaultMessage="Can I help?"
      />
    ),
    body: [
      <FormattedMessage 
        id="faq.body.contribute.1" 
        defaultMessage="Yes." 
      />,
      <FormattedMessage
        id="faq.body.contribute.2"
        defaultMessage="<a>Donations</a> keep the service free and independent."
        values={{
          a: txt => (
            <a
              key="faq-contribute-donations-link"
              rel="noreferrer noopener"
              href="https://opencollective.com/consciousdigital"
              target="_blank"
            >
              {txt}
            </a>
          ),
        }}                
      />,
      <FormattedMessage
        id="faq.body.contribute.3"
        defaultMessage="If you want to report a bug, help build the service or use it for research, see the <a>Contribute page</a>."
        values={{
          a: txt => (<Link key="faq-contribute-page-link" href="/contribute" target="_blank">{txt}</Link>),
        }}        
      />,              
    ],
  },
];
