import { cn } from "cn";

// The shared sheet every page is laid on: one 1248px measure, a 12-column grid
// from the desktop breakpoint, and generous side margins on small screens.
export function Container({ className, children, ...props }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1248px] px-5 sm:px-8 xl:px-0", className)} {...props}>
      {children}
    </div>
  );
}

// A report section: three-pixel ink head rule and a tracked caps title.
export function ReportSection({ title, titleAs: Title = "h2", id, className, children, ...props }) {
  return (
    <section id={id} className={cn("report-section", className)} {...props}>
      {title && <Title className="report-title">{title}</Title>}
      {children}
    </section>
  );
}

// A row of the fact table: label on the left, value on the right.
export function FactRow({ label, children }) {
  return (
    <div className="grid grid-cols-[minmax(7.5rem,40%)_1fr] gap-4 border-t border-rule py-2.5 text-base">
      <dt className="text-ink-3">{label}</dt>
      <dd className="min-w-0 break-words text-ink">{children}</dd>
    </div>
  );
}

// The page head on content pages: the blue display heading and a lead.
export function PageHead({ title, lead, id, children }) {
  return (
    <header className="pb-8 pt-10 md:pb-10 md:pt-14">
      <Container>
        <h1 id={id} className="max-w-[22ch] hyphens-auto break-words text-[2.5rem] font-black leading-[1.04] tracking-[-0.015em] text-brand md:text-display">
          {title}
        </h1>
        {lead && <div className="mt-4 max-w-[60ch] text-lg text-ink-2 md:text-[1.1875rem]">{lead}</div>}
        {children}
      </Container>
    </header>
  );
}

// A report-style link: brand blue, bold, underlined.
export const linkClass =
  "font-bold text-brand underline decoration-1 underline-offset-[3px] hover:text-brand-hover hover:decoration-2";
