import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import CTA from '@/components/CTA';
import Reveal from '@/components/Reveal';
import { Icon, PixelBullet, PixelMosaic } from '@/components/Brand';
import { industries } from '@/data/industries';

export const metadata: Metadata = {
  title: 'Industries',
  // 10DLC-ORIGINAL: description: 'IT consulting, cloud, AI and talent for financial services, consumer and retail, health care and life sciences, insurance and telecommunications.',
  description: 'IT consulting, cloud, AI and data solutions for financial services, consumer and retail, health care and life sciences, insurance and telecommunications.',
};

const ART: (0 | 1 | 2 | 3)[][][] = [
  [[1, 1, 0, 2], [1, 2, 2, 0], [0, 2, 3, 3], [2, 0, 3, 1]],
  [[3, 0, 2, 2], [0, 2, 2, 1], [2, 2, 1, 0], [1, 1, 0, 3]],
  [[0, 2, 2, 0], [2, 3, 3, 2], [2, 3, 3, 2], [0, 1, 1, 0]],
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sector knowledge built into every engagement."
        text="Regulation, customers and data look different in every industry. Our teams bring that context with them from day one."
        crumbs={[{ label: 'Industries' }]}
      />
      <section className="pb-8 pt-20 sm:pt-28">
        {/* 3 per row on desktop (last row centred), 2 on tablet, 1 on mobile */}
        <div className="container-site flex flex-wrap justify-center gap-6">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 3) * 90} className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <article id={ind.slug} className="card flex h-full scroll-mt-28 flex-col overflow-hidden">
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ind.image} alt={ind.title} className="aspect-[16/9] w-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-synetra-mist text-synetra-blue"><Icon name={ind.icon} /></span>
                  <h2 className="mt-4 text-xl font-semibold">{ind.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate">{ind.overview}</p>
                  <ul className="mt-4 space-y-2">
                    {ind.points.map((p) => <li key={p} className="flex gap-3 text-[15px]"><PixelBullet />{p}</li>)}
                  </ul>
                  <div className="mt-auto pt-6">
                    {ind.hasDetail ? (
                      <Link href={`/industries/${ind.slug}/`} className="btn-primary">View details <ArrowRight className="h-4 w-4" /></Link>
                    ) : (
                      <Link href="/contact/" className="btn-outline">Discuss your needs <ArrowRight className="h-4 w-4" /></Link>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
