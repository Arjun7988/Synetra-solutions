import { CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import { Eyebrow, Icon } from './Brand';
import type { Highlight } from '@/data/services';

/** Renders each service's signature section in its own layout. */
export default function ServiceHighlight({ h }: { h: Highlight }) {
  return (
    <section id="highlight" className="scroll-mt-28">
      <Reveal>
        <Eyebrow>{h.label}</Eyebrow>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{h.title}</h2>
        <p className="mt-3 max-w-2xl text-lg text-synetra-slate">{h.intro}</p>
      </Reveal>
      <div className="mt-10">
        {h.kind === 'models' && <Models h={h} />}
        {h.kind === 'roadmap' && <Roadmap h={h} />}
        {h.kind === 'stack' && <Stack h={h} />}
        {h.kind === 'journey' && <Journey h={h} />}
        {h.kind === 'impact' && <Impact h={h} />}
      </div>
    </section>
  );
}

/* Staffing: side-by-side engagement models, middle one featured */
function Models({ h }: { h: Highlight }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {h.items.map((m, i) => {
        const featured = i === 1;
        return (
          <Reveal key={m.title} delay={i * 80} className={`relative flex flex-col rounded-2xl border p-7 ${featured ? 'border-synetra-blue bg-gradient-to-b from-[#E3F0FB] to-white shadow-[0_20px_40px_-24px_rgba(1,98,182,.5)] md:-translate-y-3' : 'border-synetra-line bg-white'}`}>
            {m.tag && (
              <span className={`self-start rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${featured ? 'bg-synetra-blue text-white' : 'bg-synetra-mist text-synetra-blue'}`}>{m.tag}</span>
            )}
            <h3 className="mt-5 text-2xl font-semibold">{m.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-synetra-slate">{m.text}</p>
            <ul className="mt-6 space-y-3 border-t border-synetra-line pt-6">
              {m.points?.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px] text-synetra-ink"><CheckCircle2 className="h-5 w-5 shrink-0 text-synetra-sky" />{p}</li>
              ))}
            </ul>
          </Reveal>
        );
      })}
    </div>
  );
}

/* Executive search: vertical timeline with week markers */
function Roadmap({ h }: { h: Highlight }) {
  return (
    <ol className="relative ml-5 border-l-2 border-dashed border-synetra-line pl-8 sm:pl-10">
      {h.items.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 80} className="relative pb-9 last:pb-0">
          <span className="absolute -left-[45px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-synetra-blue font-display text-sm font-bold text-white ring-4 ring-white sm:-left-[53px]">{i + 1}</span>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
            <span className="w-28 shrink-0 text-sm font-semibold uppercase tracking-wider text-synetra-blue">{s.tag}</span>
            <div>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-synetra-slate">{s.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/* Project solutions: technology stack grouped in tiles */
function Stack({ h }: { h: Highlight }) {
  const icons = ['server', 'gauge', 'network', 'shield'];
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {h.items.map((g, i) => (
        <Reveal key={g.title} delay={(i % 2) * 80} className="rounded-2xl border border-synetra-line bg-white p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-synetra-mist text-synetra-blue"><Icon name={icons[i % icons.length]} className="h-5 w-5" /></span>
            <h3 className="text-xl font-semibold">{g.title}</h3>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {g.points?.map((p) => (
              <span key={p} className="rounded-lg border border-synetra-line bg-synetra-mist/60 px-3 py-2 text-sm font-medium text-synetra-navy">{p}</span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* Data: maturity journey as rising steps */
function Journey({ h }: { h: Highlight }) {
  const shades = ['bg-[#E3F0FB]', 'bg-[#BFDDF6]', 'bg-[#7FBDEB]', 'bg-synetra-blue'];
  return (
    <div className="grid items-end gap-4 md:grid-cols-4">
      {h.items.map((s, i) => {
        const last = i === h.items.length - 1;
        return (
          <Reveal key={s.title} delay={i * 90}>
            <div className={`flex flex-col justify-end rounded-2xl p-6 ${shades[i] ?? 'bg-synetra-blue'} ${last ? 'text-white' : ''}`} style={{ minHeight: `${160 + i * 45}px` }}>
              <span className={`font-display text-sm font-bold ${last ? 'text-white/80' : 'text-synetra-blue'}`}>Level {i + 1}</span>
              <h3 className={`mt-1 text-2xl font-semibold ${last ? '!text-white' : ''}`}>{s.title}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${last ? 'text-white/90' : 'text-synetra-ink/80'}`}>{s.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* Environmental: impact area tiles with numbered badges */
function Impact({ h }: { h: Highlight }) {
  const icons = ['globe', 'gauge', 'bulb', 'leaf', 'network', 'shield'];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {h.items.map((a, i) => (
        <Reveal key={a.title} delay={(i % 3) * 70} className="group flex gap-4 rounded-2xl border border-synetra-line bg-gradient-to-br from-white to-[#EEF7F3] p-6 transition hover:border-synetra-sky">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-synetra-blue shadow-sm ring-1 ring-synetra-line"><Icon name={icons[i % icons.length]} className="h-5 w-5" /></span>
          <div>
            <h3 className="text-lg font-semibold">{a.title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-synetra-slate">{a.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
