import type { Metadata } from 'next';
import { Award, Lightbulb, Mail, MapPin, Users } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import Reveal from '@/components/Reveal';
import { AddressLink, Eyebrow } from '@/components/Brand';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'About Us',
  // 10DLC-ORIGINAL: description: `${site.name} partners with clients and job seekers to recruit the leaders of the future, from offices in ${site.address.city}, ${site.address.state} and ${site.indiaOffice}.`,
  description: `${site.name} partners with businesses to deliver practical IT solutions, from offices in ${site.address.city}, ${site.address.state} and ${site.indiaOffice}.`,
};

const highlights = [
  { icon: Users, title: 'The Best People' },
  { icon: Lightbulb, title: 'The Best Solutions' },
  { icon: Award, title: 'The Best Results' },
];

const offices = [
  { label: 'US Office', place: <AddressLink className="hover:text-synetra-blue" /> },
  { label: 'India Office', place: site.indiaOffice },
];

const mail = <a href={`mailto:${site.email}`} className="font-medium text-synetra-blue hover:underline">{site.email}</a>;

export default function AboutPage() {
  return (
    <>
      {/* 10DLC-ORIGINAL title: Redefining Workforce Solutions */}
      <PageHero eyebrow="About Us" title="Redefining IT Solutions" crumbs={[{ label: 'About Us' }]} />

      <section className="pb-24 pt-20 sm:pt-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Eyebrow>About Us</Eyebrow>
            {/* 10DLC-ORIGINAL: Redefining Workforce Solutions */}
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Redefining IT Solutions</h2>
            <p className="mt-6 text-lg leading-relaxed text-synetra-slate">
              {/* 10DLC-ORIGINAL: At Synetra Solutions, a successful search is a partnership between a motivated and involved client, and experienced recruitment executives. We begin by listening, apply the knowledge we've gained to begin the research process, extract potential candidates, guide the interview process and then make sure the final negotiations run as smoothly as possible. */}
              At Synetra Solutions, a successful project is a partnership between a motivated and involved client and an experienced consulting team. We begin by listening, apply the knowledge we&apos;ve gained to research the options, design the right solution, guide delivery and then make sure the handover runs as smoothly as possible.
            </p>
            <p className="mt-6 border-l-4 border-synetra-blue pl-5 font-display text-xl font-semibold leading-snug text-synetra-navy sm:text-2xl">
              {/* 10DLC-ORIGINAL: By doing what we do best, Synetra Solutions lets you concentrate on your business, while we recruit your leaders for the future. */}
              By doing what we do best, Synetra Solutions lets you concentrate on your business, while we deliver the technology that moves it forward.
            </p>
          </Reveal>
          <Reveal delay={120}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/about-team.jpg" alt="The Synetra Solutions team at work" className="aspect-[4/3] w-full rounded-xl object-cover shadow-lg" />
          </Reveal>
        </div>
      </section>

      <section className="bg-synetra-mist py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Who We Serve</Eyebrow>
            {/* 10DLC-ORIGINAL: Serving Businesses & Job Seekers */}
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Serving Businesses Across Industries</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-synetra-slate">
              {/* 10DLC-ORIGINAL: Synetra Solutions is widely recognized as one of the industry's fastest growing staffing agencies. We have the capacity to build meaningful, long-lasting relationships with all our clients. Our success is a result of our commitment to the best people, the best solutions and the best results. */}
              <p>Synetra Solutions is widely recognized as one of the industry&apos;s fastest growing IT consulting firms. We have the capacity to build meaningful, long-lasting relationships with all our clients. Our success is a result of our commitment to the best people, the best solutions and the best results.</p>
              <p>We invite you to contact one of our team members today. They are committed to providing you, our clients, with an experience focused on what you value most. Email us right away at {mail}.</p>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 80} className="card flex flex-col items-center p-7 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-synetra-mist text-synetra-blue"><h.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-semibold">{h.title}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Our Offices</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Where to find us</h2>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {offices.map((o, i) => (
              <Reveal key={o.label} delay={i * 100} className="card flex items-start gap-5 p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-synetra-mist text-synetra-blue"><MapPin className="h-6 w-6" /></span>
                <div>
                  <h3 className="text-xl font-semibold">{o.label}</h3>
                  <p className="mt-1 text-[15px] text-synetra-slate">{o.place}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 flex items-center justify-center gap-2 text-[15px] text-synetra-slate">
            <Mail className="h-5 w-5 text-synetra-blue" />Email: {mail}
          </p>
        </div>
      </section>
      <CTA />
    </>
  );
}
