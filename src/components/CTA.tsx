import Link from 'next/link';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { site } from '@/data/site';
import { phoneLinkProps } from './Brand';

export default function CTA({
  title = 'Ready to start your next technology project?',
  // 10DLC-ORIGINAL: text = 'Talk to a Synetra consultant about your goals. We will recommend the right mix of technology and talent.',
  text = 'Talk to a Synetra consultant about your goals. We will recommend the right mix of technology and expertise.',
}: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-synetra-line bg-gradient-to-r from-synetra-mist via-white to-synetra-mist">
      <div className="container-site relative flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-tight text-synetra-navy sm:text-4xl">{title}</h2>
          <p className="mt-3 text-lg text-synetra-slate">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap [&>*]:justify-center">
          <Link href="/contact/" className="btn-primary">Contact Us <ArrowRight className="h-4 w-4" /></Link>
          <a href={`mailto:${site.email}`} className="btn-outline"><Mail className="h-4 w-4" /> Email Us</a>
          <a {...phoneLinkProps} className="btn-outline"><Phone className="h-4 w-4" /> Call {site.phoneVanity}</a>
        </div>
      </div>
    </section>
  );
}
