import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import Reveal from '@/components/Reveal';
import { Eyebrow, Icon } from '@/components/Brand';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Synetra Solutions is an IT consulting partner bringing together technology expertise and exceptional talent.',
};

const values = [
  { icon: 'shield', title: 'Trust', text: 'We are honest and keep our promises.' },
  { icon: 'bulb', title: 'Innovation', text: 'We use new technology when it truly helps.' },
  { icon: 'network', title: 'People', text: 'We value our clients, our team and our talent network.' },
  { icon: 'gauge', title: 'Results', text: 'We focus on outcomes you can measure.' },
  { icon: 'award', title: 'Quality', text: 'We do every job to a high standard.' },
  { icon: 'globe', title: 'Support', text: 'We are always there when you need us.' },
];

const apart = [
  { title: 'One team', text: 'Consulting, delivery and staffing from one partner.' },
  { title: 'Real experience', text: 'Our people have built and run real IT systems.' },
  { title: 'Flexible', text: 'A single expert, a team or a full project, as you need.' },
  { title: 'Secure', text: 'We follow strong security and data protection practices.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About Synetra Solutions"
        text="An IT consulting company that brings technology and people together."
        crumbs={[{ label: 'About Us' }]}
      />

      <section className="pb-24 pt-20 sm:pt-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Who we are</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-synetra-slate">
              <p>Synetra Solutions helps businesses use technology the right way. We offer IT consulting, cloud and data services, AI solutions and IT staffing.</p>
              <p>We work with companies in financial services, retail and health care. Our goal is simple: understand your needs, deliver good work and stay with you for the long term.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/about-team.jpg" alt="The Synetra Solutions team at work" className="aspect-[4/3] w-full rounded-xl object-cover shadow-lg" />
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-[2rem] border border-synetra-line bg-white p-10 shadow-sm sm:p-12">
            <Eyebrow>Our Mission</Eyebrow>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug text-synetra-navy sm:text-3xl">To help businesses grow with simple, reliable technology and the right people.</p>
          </Reveal>
          <Reveal delay={100} className="rounded-[2rem] border border-synetra-line bg-synetra-mist p-10 sm:p-12">
            <Eyebrow>Our Vision</Eyebrow>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug text-synetra-navy sm:text-3xl">To be a trusted IT partner known for quality, honesty and great results.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-synetra-mist py-24">
        <div className="container-site">
          <Reveal className="max-w-2xl"><Eyebrow>Our Values</Eyebrow><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Our values</h2></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 80} className="card p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-synetra-mist text-synetra-blue"><Icon name={v.icon} /></span>
                <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-site">
          <Reveal className="max-w-2xl"><Eyebrow>What sets us apart</Eyebrow><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Why clients choose us</h2></Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-synetra-line bg-synetra-line sm:grid-cols-2 lg:grid-cols-4">
            {apart.map((a, i) => (
              <Reveal key={a.title} delay={i * 80} className="bg-white p-8">
                <p className="font-display text-4xl font-bold text-gradient">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate">{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
