import { FormattedMessage } from "react-intl";
import { cn } from "cn";
import Regulations from "../../utils/regulations";

// The report's seal: how long the organization has to comply under the law
// the visitor picked in the form. It re-reads the regulation every time the
// form changes, so it always states the deadline that applies to this request.
export default function DeadlineSeal({ regulationType = "GDPR", className }) {
  const regulation = Regulations[regulationType] || Regulations.GDPR;

  return (
    <div
      className={cn(
        "relative flex size-[7.5rem] shrink-0 flex-col items-center justify-center rounded-full bg-brand text-center text-brand-on shadow-[0_0_0_5px_var(--paper),0_0_0_7px_var(--brand)] md:size-[11.75rem]",
        className
      )}
      role="group"
      aria-live="polite"
    >
      <span className="text-[0.625rem] font-bold uppercase tracking-[0.08em] md:text-xs md:tracking-[0.1em]">
        <FormattedMessage id="orgHero.deadlineTitle" defaultMessage="Time to comply" />
      </span>
      <span
        key={regulationType}
        className="my-0.5 text-[2.5rem] font-black leading-none tabular-nums animate-in fade-in-0 zoom-in-90 duration-500 ease-out-expo md:text-[4.25rem]"
      >
        {regulation.timeLimit}
      </span>
      <span key={`${regulationType}-unit`} className="px-3 text-xs leading-tight md:px-5 animate-in fade-in-0 duration-500 md:text-sm">
        <FormattedMessage
          id="orgHero.deadlineUnit"
          defaultMessage="days under the {regulation}"
          values={{ regulation: regulation.displayName }}
        />
      </span>
    </div>
  );
}
