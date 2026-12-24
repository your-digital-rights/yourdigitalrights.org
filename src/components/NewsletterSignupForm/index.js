import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SUBSTACK_PAID_SUBSCRIBE_URL =
  "https://newsletter.yourdigitalrights.org/subscribe?utm_source=embed&utm_content=consciousdigital";
const SUBSTACK_TERMS_OF_USE_URL =
  "https://newsletter.yourdigitalrights.org/tos?utm_source=embed_publication";
const SUBSTACK_PRIVACY_POLICY_URL =
  "https://newsletter.yourdigitalrights.org/privacy?utm_source=embed_publication";
const SUBSTACK_INFORMATION_COLLECTION_NOTICE_URL =
  "https://substack.com/ccpa?utm_source=embed_publication#personal-data-collected";

const NewsletterSignupForm = ({
  layout = "compact",
  tone = "default",
  placeholder = "Type your email...",
  buttonText = "Subscribe",
}) => {
  const containerRef = useRef(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const canSubmit = useMemo(() => email.trim().length > 3 && !isSubmitting, [email, isSubmitting]);

  useEffect(() => {
    if (hasEnteredViewport || typeof window === "undefined") {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setHasEnteredViewport(true);
      return;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            setHasEnteredViewport(true);
            observer.disconnect();
            return;
          }
        }
      },
      { rootMargin: "250px 0px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasEnteredViewport]);

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    let paidSubscribeWindow = null;
    if (typeof window !== "undefined") {
      paidSubscribeWindow = window.open("", "_blank");
      if (paidSubscribeWindow) {
        paidSubscribeWindow.opener = null;
      }
    }

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          currentUrl: window.location.href,
          currentReferrer: document.referrer || "",
          source: "embed",
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload.message || "Unable to subscribe right now. Please try again.");
      }

      if (paidSubscribeWindow && !paidSubscribeWindow.closed) {
        paidSubscribeWindow.location.replace(SUBSTACK_PAID_SUBSCRIBE_URL);
      } else {
        window.open(SUBSTACK_PAID_SUBSCRIBE_URL, "_blank", "noopener,noreferrer");
      }

      setSuccessMessage("Thanks. Continue in the new tab to complete your Substack subscription.");
      setEmail("");
    } catch (error) {
      if (paidSubscribeWindow && !paidSubscribeWindow.closed) {
        paidSubscribeWindow.close();
      }
      setErrorMessage(error.message || "Unable to subscribe right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inverted = tone === "inverted";
  const disclaimerLink = cn(
    "underline underline-offset-[3px]",
    inverted ? "text-brand-on hover:decoration-2" : "text-brand hover:text-brand-hover"
  );

  return (
    <div ref={containerRef} className={cn("w-full", layout === "compact" ? "max-w-xl" : "max-w-2xl")}>
      {hasEnteredViewport ? (
        <>
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row sm:gap-0">
            <Input
              type="email"
              name="email"
              placeholder={placeholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              aria-label="Email address"
              className={cn("sm:flex-1", inverted && "border-brand-on placeholder:text-ink-3")}
            />
            <Button
              type="submit"
              variant={inverted ? "donate" : "default"}
              disabled={!canSubmit}
              aria-busy={isSubmitting || undefined}
              className="sm:min-w-[9.5rem]"
            >
              {buttonText}
            </Button>
          </form>
          {(errorMessage || successMessage) && (
            <p
              role="status"
              className={cn(
                "mt-3 text-[0.9375rem] font-semibold",
                inverted ? "text-brand-on" : errorMessage ? "text-danger" : "text-ink"
              )}
            >
              {errorMessage || successMessage}
            </p>
          )}
        </>
      ) : (
        <div aria-hidden="true" className="flex flex-col gap-3 sm:flex-row sm:gap-0">
          <div className={cn("h-12 sm:flex-1", inverted ? "bg-brand-on/15" : "bg-rule-soft")} />
          <div className={cn("h-12 sm:w-[9.5rem]", inverted ? "bg-brand-on/25" : "bg-rule")} />
        </div>
      )}
      <p className={cn("mt-3 text-sm leading-snug", inverted ? "text-brand-on-soft" : "text-ink-3")}>
        By subscribing you agree to{" "}
        <a className={disclaimerLink} href={SUBSTACK_TERMS_OF_USE_URL} target="_blank" rel="noopener noreferrer">
          Substack&apos;s Terms of Use
        </a>
        ,{" "}
        their{" "}
        <a className={disclaimerLink} href={SUBSTACK_PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>{" "}
        and their{" "}
        <a
          className={disclaimerLink}
          href={SUBSTACK_INFORMATION_COLLECTION_NOTICE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Information collection notice
        </a>
        .
      </p>
    </div>
  );
};

export default NewsletterSignupForm;
