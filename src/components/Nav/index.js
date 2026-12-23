import { FormattedMessage, useIntl } from "react-intl";
import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import cookieCutter from "cookie-cutter";
import { CheckIcon, ChevronDownIcon, MenuIcon } from "lucide-react";
import { cn } from "cn";
import tracking from "../../utils/tracking";
import { ALT_LANGUAGES } from "../../utils/langUtils";
import Logo from "../../../public/images/type.svg";
import TWGrey from "../../../public/images/sh/tw-grey.svg";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Container } from "../Report";

const SORTED_LANGUAGES = Object.keys(ALT_LANGUAGES).sort((a, b) =>
  ALT_LANGUAGES[a].localeCompare(ALT_LANGUAGES[b])
);

const PRIMARY_LINKS = [
  { href: "/#howItWorks", text: <FormattedMessage id="nav.howItWorks" defaultMessage="How it works" /> },
  { href: "/#faq", text: <FormattedMessage id="nav.faq" defaultMessage="FAQ" /> },
  { href: "https://databrokerswatch.org/top-ten", text: <FormattedMessage id="nav.data-brokers" defaultMessage="Data Brokers" /> },
  { href: "https://consciousdigital.org/blog", text: <FormattedMessage id="nav.blog" defaultMessage="Blog" /> },
];

const ContributeLink = { href: "/contribute", text: <FormattedMessage id="nav.contribute" defaultMessage="Contribute" /> };
const AboutLink = { href: "/about", text: <FormattedMessage id="nav.about" defaultMessage="About" /> };

const DonateText = <FormattedMessage id="nav.donate" defaultMessage="Make a Donation" />;

function useLanguageChange() {
  const router = useRouter();
  return (locale) => {
    cookieCutter.set("NEXT_LOCALE", locale);
    router.push(router.asPath, router.asPath, { locale });
  };
}

function LanguageMenu({ id, className, align = "end" }) {
  const router = useRouter();
  const intl = useIntl();
  const changeLanguage = useLanguageChange();
  const current = ALT_LANGUAGES[router.locale] || ALT_LANGUAGES.en;

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        id={id}
        className={cn(
          "inline-flex h-10 cursor-pointer items-center gap-1.5 px-2 text-base font-semibold outline-none",
          className
        )}
        aria-label={intl.formatMessage({ id: "nav.language", defaultMessage: "Language" }) + ": " + current}
      >
        <span>{current}</span>
        <ChevronDownIcon aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="z-[1000] max-h-[70vh] min-w-[12rem] overflow-y-auto">
        {SORTED_LANGUAGES.map((locale) => (
          <DropdownMenuItem
            key={locale}
            lang={locale}
            onSelect={() => changeLanguage(locale)}
            className="justify-between"
          >
            {ALT_LANGUAGES[locale]}
            {locale === router.locale && <CheckIcon aria-hidden="true" className="size-4 text-brand" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DesktopLink({ href, children }) {
  const external = href.startsWith("http");
  return (
    <li>
      <Link
        href={href}
        className="relative inline-flex h-10 items-center text-base font-semibold text-brand-on after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-on after:transition-transform after:duration-200 after:ease-out-expo hover:after:scale-x-100"
        {...(external ? { rel: "noopener" } : {})}
      >
        {children}
      </Link>
    </li>
  );
}

function MobileLink({ href, children, subsection, target }) {
  return (
    <li>
      <SheetClose asChild>
        <Link
          href={href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          className={cn(
            "flex min-h-12 items-center border-t border-rule",
            subsection ? "text-base font-semibold text-ink-2" : "text-lg font-bold text-ink"
          )}
        >
          {children}
        </Link>
      </SheetClose>
    </li>
  );
}

export default function Nav({ children }) {
  const intl = useIntl();
  const [open, setOpen] = useState(false);
  const menuLabel = intl.formatMessage({ id: "nav.menu", defaultMessage: "Menu" });

  return (
    <div data-nosnippet>
      <header className="on-brand relative z-40 bg-brand text-brand-on">
        <Container className="flex h-[72px] items-center gap-6 lg:gap-10">
          <Link href="/" className="shrink-0" aria-label="YourDigitalRights.org">
            <img alt="YourDigitalRights.org" src={Logo.src} width={88} height={46} className="h-[46px] w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul id="desktop-nav" className="flex items-center gap-7">
              {PRIMARY_LINKS.map((link) => (
                <DesktopLink key={link.href} href={link.href}>{link.text}</DesktopLink>
              ))}
              <DesktopLink href={ContributeLink.href}>{ContributeLink.text}</DesktopLink>
              <DesktopLink href={AboutLink.href}>{AboutLink.text}</DesktopLink>
            </ul>
          </nav>

          <div className="ml-auto hidden items-center gap-4 lg:flex">
            <LanguageMenu id="lang-select-desktop" className="text-brand-on" />
            <Button asChild variant="donate" size="sm" className="h-10">
              <Link id="donate-desktop" href="/donate" onClick={() => tracking.trackDonate("nav desktop")}>
                {DonateText}
              </Link>
            </Button>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                id="mobile-menu-toggle"
                variant="ghost"
                size="icon"
                className="-mr-3 ml-auto text-brand-on hover:bg-brand-on/10 lg:hidden"
                aria-label={menuLabel}
              >
                <MenuIcon className="size-7" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="mob-navbar w-[min(22rem,100vw)] overflow-y-auto bg-paper px-6 pb-10 pt-16">
              <SheetTitle className="sr-only">{menuLabel}</SheetTitle>
              <ul id="mobile-nav" className="border-b border-rule">
                {PRIMARY_LINKS.map((link) => (
                  <MobileLink key={link.href} href={link.href}>{link.text}</MobileLink>
                ))}
                <MobileLink href={AboutLink.href}>{AboutLink.text}</MobileLink>
                <li className="flex min-h-12 items-center border-t border-rule">
                  <LanguageMenu id="lang-select-mobile" align="start" className="-ml-2 text-lg font-bold text-ink" />
                </li>
                <li className="border-t border-rule py-4">
                  <Button asChild variant="donate" className="w-full">
                    <Link
                      id="donate-mobile"
                      href="/donate"
                      onClick={() => {
                        setOpen(false);
                        tracking.trackDonate("nav mobile");
                      }}
                    >
                      {DonateText}
                    </Link>
                  </Button>
                </li>
                <MobileLink subsection href={ContributeLink.href}>{ContributeLink.text}</MobileLink>
                <MobileLink subsection href="/stats">
                  <FormattedMessage id="nav.stats" defaultMessage="Stats" />
                </MobileLink>
                <MobileLink subsection href="/donate">
                  <FormattedMessage id="nav.donation" defaultMessage="Make a Donation" />
                </MobileLink>
                <MobileLink subsection href="/privacy">
                  <FormattedMessage id="nav.privacyPoilcy" defaultMessage="Privacy Policy" />
                </MobileLink>
                <MobileLink subsection href="mailto:info@yourdigitalrights.org">
                  <FormattedMessage id="nav.contact" defaultMessage="Contact Us" />
                </MobileLink>
                <MobileLink subsection target="_blank" href="https://twitter.com/search?q=ownyourdata&src=typeahead_click">
                  <span className="inline-flex items-center gap-2">
                    <img src={TWGrey.src} alt="" aria-hidden="true" width={18} height={18} />
                    <FormattedMessage id="nav.twitterHastag" defaultMessage="#ownyourdata" />
                  </span>
                </MobileLink>
              </ul>
            </SheetContent>
          </Sheet>
        </Container>
      </header>
      {children}
    </div>
  );
}
