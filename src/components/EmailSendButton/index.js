import React from 'react';
import erasureEmail from "../../email-templates/erasure";
import sarEmail from "../../email-templates/sar";
import reminderEmail from "../../email-templates/reminder";
import escalationEmail from "../../email-templates/escalation";
import getInboundEmailAddress from "../../utils/email";
import mailtoLink from "../../utils/mailtoLink";
import { useIntl } from "react-intl";
import { ChevronDownIcon, ClipboardCopyIcon, MailIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function defaultAction(to, cc, subject, body) {
    return function() {
        const link = mailtoLink({to, cc, subject, body});
        return window.open(link, "_blank", "noopener");
    };
}

function gmailAction(to, cc, subject, body) {
    return function() {
        subject = encodeURIComponent(subject);
        body = encodeURIComponent(body);
        const ccPart = cc ? `cc=${cc}` : ``;
        const link = `https://mail.google.com/mail/u/0/?fs=1&tf=cm&source=mailto&${ccPart}&su=${subject}&to=${to}&body=${body}`;
        return window.open(link, "_blank", "noopener");
    };
}

function yahooAction(to, cc, subject, body) {
    return function() {
        subject = encodeURIComponent(subject);
        body = encodeURIComponent(body);
        const ccPart = cc ? `cc=${cc}` : ``;
        const link = `https://compose.mail.yahoo.com/?to=${to}&subject=${subject}&${ccPart}&body=${body}`;
        return window.open(link, "_blank", "noopener");
    };
}

function copyAction(to, cc, subject, body) {
    return function() {
        const text = (cc === null) ? 
            `to: ${to}\nsubject: ${subject}\n\n${body}` :
            `to: ${to}\ncc: ${cc}\nsubject: ${subject}\n\n${body}`;
        return navigator.clipboard.writeText(text);
    };
}

const EmailSendButton = ({ children, emailType, onClick, id = "EmailSendButton", className }) => {
    const intl = useIntl();
    const buttonRef = React.useRef(null);
    const selectedActionRef = React.useRef(null);

    const emailOptions = [
        {
            name: 'Default',
            text: intl.formatMessage({id: "sendEmailButton.default", defaultMessage: "Open in your default email client"}),
            icon: <MailIcon aria-hidden="true" className="size-5 text-brand" />,
            run: defaultAction},
        {
            name: 'Gmail',
            text: intl.formatMessage({id: "sendEmailButton.gmail", defaultMessage: "Open in Gmail"}),
            icon: <Image src="/images/sh/gmail-logo.png" alt="" width={20} height={20} loading="eager" />,
            run: gmailAction},
        {
            name: 'Yahoo mail',
            text: intl.formatMessage({id: "sendEmailButton.yahoo", defaultMessage: "Open in Yahoo Mail"}),
            icon: <Image src="/images/sh/yahoo-mail-logo.png" alt="" width={20} height={20} loading="eager" />,
            run: yahooAction},
        {
            name: 'Copy',
            text: intl.formatMessage({id: "sendEmailButton.copy", defaultMessage: "Copy email text to clipboard"}),
            icon: <ClipboardCopyIcon aria-hidden="true" className="size-5 text-brand" />,
            run: copyAction},
    ];

    const generateEmailFields = (data) => {
        const selectedAction = selectedActionRef.current || emailOptions[0];
        selectedActionRef.current = null;
        var to, cc, subject, body;
        if (emailType === 'DELETION' || emailType === 'ACCESS') {
            const emailTemplate = emailType === 'DELETION' ? erasureEmail : sarEmail;
            to = data.companyEmail;
            cc = data.followUp === "YES" ? getInboundEmailAddress(data.uuid, 'request') : null;
            subject =  emailTemplate.subject(data);
            body =  emailTemplate.body(data);
        } else if (emailType === 'REMINDER') {
            to = data.requestItem.requestEmailTo;
            cc = getInboundEmailAddress(data.requestItem.id, 'reminder');
            subject = reminderEmail.subject(data);
            body = reminderEmail.body(data);
        } else if (emailType === 'ESCALATION') {
            to = data.geo.email;
            cc = `${data.requestItem.requestEmailTo},${getInboundEmailAddress(data.requestItem.id, 'escalation')}`;
            subject = escalationEmail.subject(data);
            body = escalationEmail.body(data);
        } else {
            throw new Error(`Unsupported email type: ${emailType}`);
        }
        return {
            name: selectedAction.name,
            run: selectedAction.run(to, cc, subject, body)
        };
    };

    const handleClick = () => {
        onClick(generateEmailFields);
    };

    const handleMenuItemClick = (index) => {
        selectedActionRef.current = emailOptions[index];
        buttonRef.current.click();
    };

    return (
        <div role="group" className={`flex w-full sm:inline-flex sm:w-auto ${className || ""}`}>
            <Button
                id={id}
                ref={buttonRef}
                onClick={handleClick}
                type="submit"
                size="lg"
                className="h-auto min-h-14 min-w-0 flex-1 whitespace-normal px-7 py-3 leading-tight"
            >
                {children}
            </Button>
            <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                    <Button
                        id={`${id}Menu`}
                        type="button"
                        size="icon-lg"
                        className="h-auto min-h-14 self-stretch border-l border-brand-on/40"
                        aria-label={intl.formatMessage({id: "sendEmailButton.choose", defaultMessage: "Choose how to send"})}
                    >
                        <ChevronDownIcon aria-hidden="true" className="size-6" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" sideOffset={4} className="z-50 min-w-[18rem]">
                    {emailOptions.map((option, index) => (
                        <DropdownMenuItem
                            key={option.name}
                            onSelect={() => handleMenuItemClick(index)}
                            className="min-h-11 gap-3 text-base"
                        >
                            {option.icon}
                            {option.text}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}

export default EmailSendButton;
