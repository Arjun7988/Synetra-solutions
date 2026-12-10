import { site, addressLine } from '@/data/site';

/* Shared building blocks for the Privacy Policy and Terms of Service pages. */

export function LegalBody({ children, effectiveDate = true }: { children: React.ReactNode; effectiveDate?: boolean }) {
  return (
    <section className="bg-white">
      {/* First child never adds top margin, so the column starts at the same height with or without the date line */}
      <div className="mx-auto max-w-3xl px-5 py-16 text-[16px] leading-relaxed text-synetra-slate sm:px-8 [&>*:first-child]:mt-0">
        {effectiveDate && <p className="text-sm text-synetra-slate/80">Effective Date: {site.legalUpdated}</p>}
        {children}
      </div>
    </section>
  );
}

export function LegalHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 text-2xl font-semibold">{children}</h2>;
}

export function P({ children, className = 'mt-4' }: { children: React.ReactNode; className?: string }) {
  return <p className={className}>{children}</p>;
}

export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-synetra-blue" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** "Label: text" list item with the label in bold. The text itself is unchanged. */
export function Labelled({ label, children }: { label: string; children: React.ReactNode }) {
  return <><strong className="font-semibold text-synetra-navy">{label}:</strong> {children}</>;
}

export const linkClass = 'font-medium text-synetra-blue underline-offset-4 hover:underline';
export const EmailLink = () => <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>;
export const PhoneLink = () => <a href={site.phoneHref} className={`${linkClass} whitespace-nowrap`}>{site.phone}</a>;

export function LegalContact() {
  return (
    <address className="mt-6 rounded-xl border border-synetra-line bg-synetra-mist p-6 not-italic sm:p-8">
      <p className="font-display text-lg font-semibold text-synetra-navy">{site.name}</p>
      <p className="mt-2">{addressLine}</p>
      <p className="mt-1"><PhoneLink /></p>
      <p className="mt-1"><EmailLink /></p>
    </address>
  );
}
