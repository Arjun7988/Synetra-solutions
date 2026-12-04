import { ArrowDown, ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';
import { Fragment } from 'react';
import Reveal from '@/components/Reveal';
import { Eyebrow, Icon } from '@/components/Brand';
import type { CaseStudies, ServiceSection } from '@/data/services';

const h2 = 'mt-4 text-3xl font-semibold sm:text-4xl';
const iconBox = 'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-synetra-mist text-synetra-blue transition-colors group-hover:bg-synetra-blue group-hover:text-white';

/** Renders a service page's custom sections (used instead of the standard template). */
export function ServiceSections({ sections, image, alt }: { sections: ServiceSection[]; image: string; alt: string }) {
  return (
    <>
      {sections.map((sec) => {
        const head = (
          <Reveal>
            <Eyebrow>{sec.nav}</Eyebrow>
            <h2 className={h2}>{sec.title}</h2>
            {sec.subtitle && <p className="mt-3 text-lg text-synetra-slate">{sec.subtitle}</p>}
          </Reveal>
        );

        if (sec.layout === 'intro') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="grid items-center gap-10 xl:grid-cols-2">
                <div>
                  {head}
                  <div className="mt-6 space-y-5 text-lg leading-relaxed text-synetra-slate">
                    {sec.items.map((it) => <p key={it.text.slice(0, 24)}>{it.text}</p>)}
                  </div>
                </div>
                <Reveal delay={120}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={alt} className="aspect-[4/3] w-full rounded-xl object-cover shadow-md" />
                </Reveal>
              </div>
            </section>
          );
        }

        if (sec.layout === 'timeline') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="rounded-[2rem] bg-synetra-mist p-6 sm:p-12">
                {head}
                <ol className="relative mt-10 space-y-6">
                  <span aria-hidden className="absolute bottom-8 left-[31px] top-8 hidden w-1 rounded-full bg-gradient-to-b from-synetra-blue to-synetra-sky sm:block" />
                  {sec.items.map((it, i) => (
                    <Reveal as="li" key={it.title} delay={i * 70} className="relative flex flex-col gap-4 sm:flex-row sm:gap-8">
                      <span className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-4 border-synetra-mist bg-synetra-blue font-display text-2xl font-bold text-white shadow-md">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="card flex-1 p-6 sm:p-7">
                        <h3 className="text-xl font-semibold">{it.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate sm:text-base">{it.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </section>
          );
        }

        if (sec.layout === 'panelGrid') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="rounded-[2rem] bg-synetra-mist p-6 sm:p-12">
                {head}
                {sec.intro && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-synetra-slate">{sec.intro}</p>}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {sec.items.map((it, i) => (
                    <Reveal key={it.text} delay={(i % 2) * 70} className="card group flex items-center gap-4 p-5">
                      <span className={iconBox}><Icon name={it.icon ?? 'brain'} /></span>
                      <p className="font-display text-lg font-semibold text-synetra-navy">{it.text}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (sec.layout === 'rows') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              {head}
              <ol className="mt-10 space-y-4">
                {sec.items.map((it, i) => (
                  <Reveal as="li" key={it.title} delay={i * 60} className="flex items-center gap-5 rounded-xl border border-synetra-line border-l-4 border-l-synetra-blue bg-white p-5 shadow-sm sm:gap-8 sm:p-6">
                    <span className="w-10 shrink-0 font-display text-3xl font-bold text-gradient sm:w-14 sm:text-4xl">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-lg font-semibold sm:text-xl">{it.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-synetra-slate">{it.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </section>
          );
        }

        if (sec.layout === 'roadmap') {
          // Numbered circles on a connecting line; zig-zags either side of a centre line on wide screens.
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="rounded-[2rem] bg-synetra-mist p-6 sm:p-12">
                {head}
                <ol className="relative mt-12">
                  <span aria-hidden className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-synetra-sky/50 xl:left-1/2" />
                  {sec.items.map((it, i) => (
                    <Reveal as="li" key={it.title} delay={i * 70} className={`relative pb-8 pl-20 last:pb-0 xl:grid xl:grid-cols-2 xl:gap-20 xl:pl-0 ${i ? 'xl:-mt-20' : ''}`}>
                      <span className="absolute left-6 top-0 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-synetra-blue bg-white font-display text-lg font-bold text-synetra-blue shadow-md xl:left-1/2">
                        {i + 1}
                      </span>
                      <div className={`rounded-2xl bg-white p-6 shadow-sm ${i % 2 ? 'xl:col-start-2' : 'xl:col-start-1 xl:text-right'}`}>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-synetra-sky">Step {i + 1}</p>
                        <h3 className="mt-1.5 text-xl font-semibold">{it.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate">{it.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </section>
          );
        }

        if (sec.layout === 'featureCards') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="rounded-[2rem] bg-synetra-mist p-6 sm:p-12">
                {head}
                <div className={`mt-10 grid gap-5 ${sec.items.length % 2 === 0 ? 'md:grid-cols-2' : 'lg:grid-cols-3'}`}>
                  {sec.items.map((it, i) => (
                    <Reveal key={it.title} delay={(i % 3) * 80} className="card group flex flex-col p-7">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-synetra-blue to-synetra-sky text-white shadow-md">
                        <Icon name={it.icon ?? 'brain'} className="h-7 w-7" />
                      </span>
                      <h3 className="mt-6 text-xl font-semibold">{it.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-synetra-slate">{it.text}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (sec.layout === 'bigNumbers') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              {head}
              <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
                {sec.items.map((it, i) => (
                  <Reveal as="li" key={it.title} delay={i * 80} className="border-t-4 border-synetra-blue pt-6">
                    <span className="font-display text-6xl font-bold leading-none text-gradient">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-5 text-xl font-semibold">{it.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate">{it.text}</p>
                  </Reveal>
                ))}
              </ol>
            </section>
          );
        }

        if (sec.layout === 'flow') {
          // Steps in a row joined by arrows (stacked with down arrows on smaller screens).
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="rounded-[2rem] bg-gradient-to-br from-synetra-mist via-synetra-mist to-emerald-50 p-6 sm:p-12">
                {head}
                <ol className="mt-10 flex flex-col items-stretch gap-3 xl:flex-row xl:gap-2">
                  {sec.items.map((it, i) => (
                    <Fragment key={it.title}>
                      {i > 0 && (
                        <li aria-hidden className="flex items-center justify-center text-synetra-blue">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
                            <ArrowDown className="h-5 w-5 xl:hidden" /><ArrowRight className="hidden h-5 w-5 xl:block" />
                          </span>
                        </li>
                      )}
                      <Reveal as="li" delay={i * 90} className="card flex flex-1 flex-col p-7">
                        <div className="flex items-center justify-between">
                          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-synetra-blue to-emerald-500 text-white shadow-md">
                            <Icon name={it.icon ?? 'brain'} className="h-7 w-7" />
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-synetra-sky">Step {i + 1}</span>
                        </div>
                        <h3 className="mt-6 text-xl font-semibold">{it.title}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-synetra-slate">{it.text}</p>
                      </Reveal>
                    </Fragment>
                  ))}
                </ol>
              </div>
            </section>
          );
        }

        if (sec.layout === 'solutionBlocks') {
          // Cards with bulleted "label: text" points. Five cards → 3 on top, 2 wider below.
          const five = sec.items.length === 5;
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="rounded-[2rem] bg-synetra-mist p-6 sm:p-12">
                {head}
                <div className={`mt-10 grid gap-5 md:grid-cols-2 ${five ? 'lg:grid-cols-6' : 'lg:grid-cols-3'}`}>
                  {sec.items.map((it, i) => (
                    <Reveal key={it.title} delay={(i % 3) * 80} className={`card flex flex-col p-7 ${five ? (i < 3 ? 'lg:col-span-2' : 'lg:col-span-3') : ''} ${five && i === 2 ? 'md:col-span-2 lg:col-span-2' : ''}`}>
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-synetra-blue to-synetra-sky text-white shadow-md">
                        <Icon name={it.icon ?? 'brain'} className="h-7 w-7" />
                      </span>
                      <h3 className="mt-6 text-xl font-semibold">{it.title}</h3>
                      <ul className="mt-4 space-y-3">
                        {it.points?.map((pt) => (
                          <li key={pt.label} className="flex gap-3 text-[15px] leading-relaxed text-synetra-slate">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-synetra-blue" />
                            <span><strong className="font-semibold text-synetra-navy">{pt.label}:</strong> {pt.text}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (sec.layout === 'statement') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <Reveal className="rounded-[2rem] border border-synetra-line bg-gradient-to-br from-synetra-mist to-white px-6 py-12 text-center sm:px-14 sm:py-16">
                <p className="mx-auto max-w-3xl font-display text-2xl font-semibold leading-snug text-synetra-navy sm:text-3xl">{sec.title}</p>
              </Reveal>
            </section>
          );
        }

        if (sec.layout === 'checklist') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="grid items-center gap-10 rounded-[2rem] bg-synetra-mist p-8 sm:p-12 xl:grid-cols-2">
                <Reveal>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={alt} className="aspect-[4/3] w-full rounded-xl object-cover shadow-md" />
                </Reveal>
                <div>
                  {head}
                  <ul className="mt-8 space-y-5">
                    {sec.items.map((it, i) => (
                      <Reveal as="li" key={it.text} delay={i * 80} className="flex gap-4 text-lg leading-relaxed text-synetra-navy">
                        <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-synetra-blue" />{it.text}
                      </Reveal>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        }

        if (sec.layout === 'numbered') {
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              {head}
              <ol className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {sec.items.map((it, i) => (
                  <Reveal as="li" key={it.title} delay={(i % 3) * 70} className="card p-6">
                    <span className="font-display text-2xl font-bold text-gradient">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-lg font-semibold">{it.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-synetra-slate">{it.text}</p>
                  </Reveal>
                ))}
              </ol>
            </section>
          );
        }

        // 'cards' (icon grid, 3 per row) and 'grid2' (2×2)
        const cols = sec.layout === 'grid2' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-3';
        return (
          <section key={sec.id} id={sec.id} className="scroll-mt-28">
            {head}
            <div className={`mt-10 grid gap-5 ${cols}`}>
              {sec.items.map((it, i) => (
                <Reveal key={it.title} delay={(i % 3) * 70} className="card group p-7">
                  <span className={iconBox}><Icon name={it.icon ?? 'brain'} /></span>
                  <h3 className="mt-5 text-xl font-semibold">{it.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate">{it.text}</p>
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}

/** Large case-study cards; icon panel alternates sides on desktop. */
export function CaseStudyList({ cs }: { cs: CaseStudies }) {
  return (
    <section id={cs.id} className="scroll-mt-28">
      <Reveal><Eyebrow>{cs.nav}</Eyebrow><h2 className={h2}>{cs.title}</h2></Reveal>
      <div className="mt-10 space-y-6">
        {cs.items.map((c, i) => (
          <Reveal key={c.title} className={`card group flex flex-col gap-6 overflow-hidden p-7 sm:p-9 md:items-start ${i % 2 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
            <div className="flex shrink-0 flex-row items-center gap-4 md:w-48 md:flex-col md:items-start">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-synetra-blue to-synetra-sky text-white shadow-md">
                <Icon name={c.icon} className="h-8 w-8" />
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-synetra-sky">Case study {String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-2xl font-semibold">{c.title}</h3>
              {c.subtitle && <p className="mt-1 font-medium text-synetra-blue">{c.subtitle}</p>}
              {c.badge && (
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-synetra-mist px-4 py-2 text-sm font-semibold text-synetra-blue">
                  <TrendingUp className="h-4 w-4" />{c.badge}
                </span>
              )}
              <p className="mt-4 text-[15px] leading-relaxed text-synetra-slate sm:text-base">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
