import Link from "next/link";
import tracking from "../../utils/tracking";
import { FormattedMessage } from "react-intl";
import { Button } from "@/components/ui/button";
import { Container } from "../Report";

// The support appeal: a white band, ruled like a report section.
const Donations = ({ children }) => {
  const trackDonate = (type) => {
    tracking.trackDonate(type, "Donation Component");
  };

  return (
    <section id="donations" className="bg-surface py-14 md:py-16">
      <Container>
        <div className="report-section grid gap-6 pt-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[2rem] font-black leading-[1.08] tracking-[-0.01em] text-brand">
              <FormattedMessage id="donations.headingDonate" defaultMessage="We need your support" />
            </h2>
            <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink-2">
              <FormattedMessage
                id="donations.donateIntro"
                defaultMessage="YourDigitalRights.org was created because we believe that privacy matters, and that exercising your right to privacy should be easy. That's why we've made it free. By donating, or becoming a supporting member you can help ensure our long-term financial stability and independence."
              />
            </p>
            {children}
          </div>
          <div className="flex items-end lg:col-span-4 lg:col-start-9 lg:justify-end">
            <Button asChild variant="donate" size="lg">
              <Link href="/donate" onClick={() => trackDonate("Donation - Donate Page")}>
                <FormattedMessage id="donations.donate" defaultMessage="Donate" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Donations;
