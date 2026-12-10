import Link from 'next/link';
import { ChevronRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Brand';
import { services, serviceHref } from '@/data/services';
import { industries, industryHref } from '@/data/industries';
import { site } from '@/data/site';

export default function Footer() {
  const head = 'font-display text-lg font-semibold text-synetra-navy';
  const link = 'flex items-center gap-1.5 text-[15px] text-synetra-slate transition-colors hover:text-synetra-blue';
  return (
    <footer className="mt-auto border-t border-synetra-line bg-synetra-mist text-synetra-ink">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <span className="inline-flex rounded-lg bg-white px-4 py-3 shadow-sm"><Logo className="h-[72px]" /></span>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-synetra-slate">
            Synetra Solutions is an IT consulting partner for AI, cloud, data, IT project delivery and technology talent.
          </p>
          <a href={site.linkedin} aria-label="LinkedIn" className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-synetra-blue shadow-sm transition hover:bg-synetra-blue hover:text-white"><Linkedin className="h-4 w-4" /></a>
        </div>
        <div>
          <p className={head}>Services</p>
          <ul className="mt-5 space-y-3">{services.map((s) => <li key={s.slug}><Link href={serviceHref(s)} className={link}><ChevronRight className="h-4 w-4 text-synetra-blue" />{s.title}</Link></li>)}</ul>
        </div>
        <div>
          <p className={head}>Quick Links</p>
          <ul className="mt-5 space-y-3">
            {[{ t: 'Home', h: '/' }, { t: 'About', h: '/about/' }, { t: 'Services', h: '/services/' }, { t: 'Industries', h: '/industries/' }, { t: 'Contact Us', h: '/contact/' }].map((l) => (
              <li key={l.t}><Link href={l.h} className={link}><ChevronRight className="h-4 w-4 text-synetra-blue" />{l.t}</Link></li>
            ))}
          </ul>
          <p className={`${head} mt-8`}>Industries</p>
          <ul className="mt-5 space-y-3">{industries.map((i) => <li key={i.slug}><Link href={industryHref(i)} className={link}><ChevronRight className="h-4 w-4 text-synetra-blue" />{i.title}</Link></li>)}</ul>
        </div>
        <div>
          <p className={head}>Contact Us</p>
          <ul className="mt-5 space-y-4 text-[15px] text-synetra-slate">
            {site.locations.map((l) => (
              <li key={l} className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" />{l}</li>
            ))}
            <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" /><a href={site.phoneHref} className="hover:text-synetra-blue">{site.phone}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" /><a href={`mailto:${site.email}`} className="hover:text-synetra-blue">{site.email}</a></li>
          </ul>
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
