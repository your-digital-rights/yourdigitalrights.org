import { FormattedMessage, injectIntl } from "react-intl";
import mailtoLink from "../../utils/mailtoLink";
import {
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
} from "react-share";
import tracking from "../../utils/tracking";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChrome, faFirefox } from "@fortawesome/free-brands-svg-icons";
import Image from 'next/image';
import ExtensionToolTipImage from "../../../public/images/extensionHelperImages/extensionToolTipImage.png";
import FBIcon from "../../../public/images/sh/fb.svg";
import LinkedInIcon from "../../../public/images/sh/lin.svg";
import TwitterIcon from "../../../public/images/sh/tw.svg";
import EmailIcon from "../../../public/images/sh/mail.svg";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Container } from "../Report";

const Social = ({
  intl,
  sourcePage = "thankyou" /* default value */,
  style,
}) => {

  const emailSubject = intl.formatMessage({
    id: "social.emailSubject",
    defaultMessage:
      "Find out what personal data thousands of organizations have on you, and get them to delete it | Your Digital Rights",
  });
  const emailBody = intl.formatMessage({
    id: "social.emailBody",
    defaultMessage:
      "Check out YourDigitalRights.org, a free service which makes it easy to find out what personal data thousands of organizations have on you, and get them to delete it.",
  });
  const twitterTitle = intl.formatMessage({
    id: "social.twitterTitle",
    defaultMessage:
      "Find out what personal data thousands of organizations have on you, and get them to delete it. Check out yourdigitalrights.org.",
  });
  const facebookQuote = intl.formatMessage({
    id: "social.facebookQuote",
    defaultMessage:
      "Find out what personal data thousands of organizations have on you, and get them to delete it. Check out yourdigitalrights.org.",
  });
  const emailLink = mailtoLink({ subject: emailSubject, body: emailBody });

  const handleEmailClick = (e) => {
    e.preventDefault();
    window.open(emailLink);
  };

  const shareButtonProps = {
    className: "ss-btn",
  };

  const trackShare = (network) => {
    tracking.trackSocialShare(network, sourcePage);
  };

  const trackWebExtension = (brower) => {
    tracking.trackWebExtension(brower, sourcePage);
  };

  const shareLink =
    "ss-btn inline-flex size-12 items-center justify-center border border-rule bg-surface transition-colors duration-150 hover:border-brand hover:bg-brand-tint";

  return (
    <section className={cn("ss py-12", sourcePage === "thankyou" ? "" : "bg-surface")} style={style}>
      <Container>
        {sourcePage === "homepage" && (
          <div id="Extension" className="report-section mb-12 grid gap-8 pt-6 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-4">
              <Image src={ExtensionToolTipImage} alt="Extension helper" className="h-auto w-full max-w-[20rem]" />
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <h2 className="text-[1.75rem] font-black leading-tight text-brand">
                <FormattedMessage id="social.extensionHeadline" defaultMessage="Opt out directly from your browser" />
              </h2>
              <p className="mt-3 max-w-[60ch] text-[1.0625rem] leading-relaxed text-ink-2">
                <FormattedMessage id="social.extensionText" defaultMessage="Do you want better control over who has access to your personal data? Our browser extension allows you to opt out of the websites you visit with a click of a button." />
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <a
                    onClick={() => trackWebExtension("chrome-extension")}
                    aria-label={intl.formatMessage({id: "social.chromeTitle", defaultMessage: "Google Chrome Extension"})}
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://chrome.google.com/webstore/detail/opt-out-one-click-gdpr-er/dedldhojjkgbejnmmfpmbnbihmmpfbpd?hl=en-GB"
                  >
                    <FontAwesomeIcon color="#005ea5" icon={faChrome} />
                    <FormattedMessage id="social.chromeCTA" defaultMessage="Download it for Chrome" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a
                    onClick={() => trackWebExtension("firefox-extension")}
                    aria-label={intl.formatMessage({id: "social.frefoxTitle", defaultMessage: "FireFox Extention"})}
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://addons.mozilla.org/en-GB/android/addon/opt-out/"
                  >
                    <FontAwesomeIcon color="#005ea5" icon={faFirefox} />
                    <FormattedMessage id="social.firefoxCTA" defaultMessage="Download it for Firefox" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <h2 className="text-lg font-bold text-ink">
            <FormattedMessage
              id="social.shareHeading"
              defaultMessage="If you find this service useful, please spread the word"
            />
          </h2>
          <div className="flex gap-3">
            <FacebookShareButton
              additionalProps={shareButtonProps}
              beforeOnClick={trackShare.bind(null, "facebook")}
              url={
                "https://yourdigitalrights.org/?pk_campaign=siteshare&pk_kwd=facebook&pk_source=" +
                sourcePage
              }
              className={`${shareLink} SocialMediaShareButton--facebook`}
              resetButtonStyle={false}
              quote={facebookQuote}
            >
              <Image src={FBIcon} alt="Share on Facebook" width={28} height={28} />
            </FacebookShareButton>
            <LinkedinShareButton
              additionalProps={shareButtonProps}
              beforeOnClick={trackShare.bind(null, "linkedin")}
              url={
                "https://yourdigitalrights.org/?pk_campaign=siteshare&pk_kwd=linkedin&pk_source=" +
                sourcePage
              }
              className={`${shareLink} SocialMediaShareButton--linkedin`}
              resetButtonStyle={false}
            >
              <Image src={LinkedInIcon} alt="Share on LinkedIn" width={28} height={28} />
            </LinkedinShareButton>
            <TwitterShareButton
              additionalProps={shareButtonProps}
              beforeOnClick={trackShare.bind(null, "twitter")}
              url={
                "https://yourdigitalrights.org/?pk_campaign=siteshare&pk_kwd=twitter&pk_source=" +
                sourcePage
              }
              title={twitterTitle}
              hashtags={[
                "GDPR",
                "CCPA",
                "yourdigitalrights",
                "righttobeforgotten",
                "optout",
                "ownyourdata",
              ]}
              className={`${shareLink} SocialMediaShareButton--twitter`}
              resetButtonStyle={false}
            >
              <Image src={TwitterIcon} alt="Share on X" width={28} height={28} />
            </TwitterShareButton>
            <a
              href={emailLink}
              onClick={handleEmailClick}
              className={`${shareLink} SocialMediaShareButton--email`}
            >
              <Image src={EmailIcon} alt="Share by email" width={28} height={28} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default injectIntl(Social);
