import type { Metadata } from 'next';
import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { AddressLink, Logo, PhoneLink, linkedinLinkProps } from '@/components/Brand';
import { flags, site } from '@/data/site';
import { visibleServices } from '@/data/services';

export const metadata: Metadata = {
  title: 'Contact Us',
  // 10DLC-ORIGINAL: description: 'Talk to a Synetra consultant about AI, cloud, data, IT projects or technology talent.',
  description: 'Talk to a Synetra consultant about AI, cloud, data or IT projects.',
};

export default function ContactPage() {
  const row = 'flex gap-4';
  const ico = 'mt-0.5 h-5 w-5 shrink-0 text-synetra-blue';
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about what you're building."
        text="Share a few details and a consultant will get back to you as soon as possible."
        crumbs={[{ label: 'Contact Us' }]}
      />
      <section className="pb-24 pt-20 sm:pt-28">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <aside className="relative flex flex-col overflow-hidden rounded-[2rem] border border-synetra-line bg-gradient-to-br from-synetra-mist to-white p-10">
            <span className="inline-flex self-start rounded-2xl bg-white px-4 py-3 shadow-sm"><Logo className="h-[72px]" /></span>
            <p className="mt-8 font-display text-2xl font-semibold leading-snug text-synetra-navy">One conversation is enough to find out whether we can help.</p>
            <ul className="mt-10 space-y-6 text-[15px] text-synetra-slate">
              <li><PhoneLink className={row} icon={<Phone className={ico} />} /></li>
              <li className={row}><Mail className={ico} /><a href={`mailto:${site.email}`} className="hover:text-synetra-blue">{site.email}</a></li>
              <li className={row}><MapPin className={ico} /><span><span className="font-semibold text-synetra-navy">USA Office:</span> <AddressLink className="hover:text-synetra-blue" /></span></li>
              <li className={row}><MapPin className={ico} /><span><span className="font-semibold text-synetra-navy">India Office:</span> {site.indiaOffice}</span></li>
              <li className={row}><Linkedin className={ico} /><a {...linkedinLinkProps} className="hover:text-synetra-blue">Follow us on LinkedIn</a></li>
            </ul>
            <span aria-hidden className="pointer-events-none absolute -bottom-6 -right-6 grid grid-cols-3 gap-2.5 opacity-10">
              {[1, 1, 0, 1, 1, 1, 0, 1, 0].map((v, i) => <span key={i} className={`h-8 w-8 rounded-[6px] ${v ? 'bg-synetra-sky' : ''}`} />)}
            </span>
          </aside>
          <ContactForm services={visibleServices.map((s) => ({ value: s.slug, label: s.title }))} showConsentBox={flags.showPrivacyConsentBox} />
        </div>
      </section>
    </>
  );
}
