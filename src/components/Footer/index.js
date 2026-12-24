import { FormattedMessage } from "react-intl";
import Link from "next/link";
import tracking from "../../utils/tracking";
import { Button } from "@/components/ui/button";
import { Container } from "../Report";
import { dropHref, useShowDrop } from "../DropPromo";

const footerLink =
  "text-[0.9375rem] font-semibold text-ink underline decoration-rule underline-offset-[3px] hover:text-brand hover:decoration-brand";

const DisclaimerText = (
  <FormattedMessage
    id="footer.disclaimer"
    defaultMessage="<span>Disclaimer:</span> This service is provided as is, without warranty of any kind. Use of this service is entirely at your own risk. We cannot take responsibility for any direct or indirect damages resulting from the use of this service. The information provided by this service along with the content on our website related to legal matters is provided for your private use and does not constitute legal advice. If you need legal advice for a specific problem, you should consult with a licensed attorney."
    values={{
      span: (txt) => (
        <strong key="footer-disclaimer-label" className="font-bold text-ink">
          {txt}
        </strong>
      ),
    }}
  />
);

const Footer = ({ showRoadmap = true }) => {
  const showDrop = useShowDrop();
  return (
    <footer className="bg-paper pb-12 pt-10">
      <Container>
        <div className="report-section grid gap-8 pt-6 lg:grid-cols-12 lg:gap-6">
          <ul className="flex flex-col gap-2.5 lg:col-span-3">
            <li>
              <FormattedMessage
                id="footer.madeBy"
                defaultMessage="<a>Made by Conscious Digital</a>"
                values={{
                  a: (txt) => (
                    <a key="footer-made-by-link" className={footerLink} target="_blank" href="https://consciousdigital.org">
                      {txt}
                    </a>
                  ),
                }}
              />
            </li>
            {showDrop && (
              <li className="flex flex-wrap items-center gap-2">
                <a
                  id="FooterDropLink"
                  className={footerLink}
                  target="_blank"
                  rel="noopener"
                  href={dropHref("footer")}
                  onClick={() => tracking.trackDrop("Footer")}
                >
                  Digital Rite of Passage
                </a>
                <span className="bg-orange-tint px-[7px] py-[3px] text-xs font-bold uppercase tracking-[0.06em] text-ink">
                  New
                </span>
              </li>
            )}
            <li>
              <FormattedMessage
                id="footer.stats"
                defaultMessage="<a>Statistics</a>"
                values={{
                  a: (txt) => (
                    <Link key="footer-stats-link" className={footerLink} href="/stats">
                      {txt}
                    </Link>
                  ),
                }}
              />
            </li>
            <li>
              <FormattedMessage
                id="footer.privacyPolicy"
                defaultMessage="<a>Privacy Policy</a>"
                values={{
                  a: (txt) => (
                    <Link key="footer-privacy-link" className={footerLink} href="/privacy">
                      {txt}
                    </Link>
                  ),
                }}
              />
            </li>
            <li>
              <a className={footerLink} target="_blank" rel="nofollow" href="https://www.uplead.com">
                Logos by UpLead
              </a>
            </li>
          </ul>
          <div className="lg:col-span-8 lg:col-start-5">
            <p className="max-w-[80ch] text-sm leading-relaxed text-ink-3">{DisclaimerText}</p>
            {showRoadmap && (
              <Button asChild variant="donate" size="sm" className="mt-6 h-auto min-h-10 max-w-full shrink py-2 whitespace-normal">
                <a href="https://wishlist.yourdigitalrights.org/" onClick={() => tracking.trackWishlist()}>
                  <FormattedMessage id="footer.wishList" defaultMessage="make a wish on our roadmap" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
