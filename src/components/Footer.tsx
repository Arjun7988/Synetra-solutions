import Link from 'next/link';
import { ChevronRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { AddressLink, linkedinLinkProps } from './Brand';
import { services, serviceHref } from '@/data/services';
import { industries, industryHref } from '@/data/industries';
import { site } from '@/data/site';

const quickLinks = [
  { t: 'Home', h: '/' }, { t: 'About', h: '/about/' }, { t: 'Services', h: '/services/' }, { t: 'Industries', h: '/industries/' },
  { t: 'Contact Us', h: '/contact/' }, { t: 'Privacy Policy', h: '/privacy-policy/' }, { t: 'Terms of Service', h: '/terms-of-service/' },
];

export default function Footer() {
  const head = 'font-display text-lg font-semibold text-synetra-navy';
  const link = 'flex items-start gap-1.5 text-[15px] text-synetra-slate transition-colors hover:text-synetra-blue';
  const chevron = <ChevronRight className="mt-[3px] h-4 w-4 shrink-0 text-synetra-blue" />;
  const list = (items: { t: string; h: string }[]) => (
    <ul className="mt-5 space-y-3">{items.map((l) => <li key={l.h}><Link href={l.h} className={link}>{chevron}{l.t}</Link></li>)}</ul>
  );
  return (
    <footer className="mt-auto border-t border-synetra-line bg-synetra-mist text-synetra-ink">
      {/* 4 equal columns on desktop, 2×2 on tablet, 1 column on mobile */}
      <div className="container-site grid grid-cols-1 gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className={head}>Services</p>
          {list(services.map((s) => ({ t: s.title, h: serviceHref(s) })))}
        </div>
        <div>
          <p className={head}>Industries</p>
          {list(industries.map((i) => ({ t: i.title, h: industryHref(i) })))}
        </div>
        <div>
          <p className={head}>Quick Links</p>
          {list(quickLinks)}
        </div>
        <div>
          <p className={head}>Contact Us</p>
          <ul className="mt-5 space-y-4 text-[15px] text-synetra-slate">
            <li><AddressLink className="flex gap-3 hover:text-synetra-blue" icon={<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" />} /></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" />{site.indiaOffice}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" /><a href={site.phoneHref} className="hover:text-synetra-blue">{site.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" /><a href={`mailto:${site.email}`} className="hover:text-synetra-blue">{site.email}</a></li>
          </ul>
          <a {...linkedinLinkProps} className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-synetra-blue shadow-sm transition hover:bg-synetra-blue hover:text-white"><Linkedin className="h-4 w-4" /></a>
        </div>
      </div>
      <div className="border-t border-synetra-line bg-white">
        <div className="container-site flex flex-col items-center gap-2.5 py-5 text-center text-sm text-synetra-slate lg:flex-row lg:justify-between lg:gap-6 lg:text-left">
          <p>© {new Date().getFullYear()} Synetra Solutions. All rights reserved.</p>
          <nav aria-label="Legal" className="flex items-center gap-2">
            <Link href="/privacy-policy/" className="underline-offset-4 transition-colors hover:text-synetra-blue hover:underline">Privacy Policy</Link>
            <span aria-hidden>·</span>
            <Link href="/terms-of-service/" className="underline-offset-4 transition-colors hover:text-synetra-blue hover:underline">Terms of Service</Link>
          </nav>
          <a href="https://vspinnovations.com/" target="_blank" rel="noopener noreferrer" className="font-medium text-synetra-navy transition-colors hover:text-synetra-blue">Developed by VSP Innovations</a>
        </div>
      </div>
    </footer>
  );
}
