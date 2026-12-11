'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { site } from '@/data/site';

/*
 * Contact form, submitted to Netlify Forms.
 * Netlify detects the form from public/__forms.html at deploy time: field names here must match that file.
 */

type Field = 'name' | 'email' | 'phone' | 'company' | 'service' | 'message' | 'consent';
type TextField = Exclude<Field, 'consent'>;
type Values = Record<TextField, string> & { consent: boolean };
type Status = 'idle' | 'sending' | 'success' | 'error';

const ALL_FIELDS: Field[] = ['name', 'email', 'phone', 'company', 'service', 'message', 'consent'];
const EMPTY: Values = { name: '', email: '', phone: '', company: '', service: '', message: '', consent: false };
const MSG_MAX = 1000;
/** A 'Service of Interest' option. The page passes in the visible services only, so this client component never imports
 *  the services data (keeps hidden services' text out of the JavaScript bundle). */
export type ServiceOption = { value: string; label: string };

// Letters (any language), spaces, hyphens, apostrophes (straight or curly, as phone keyboards type them) and periods.
const NAME_RE = /^[\p{L}\p{M} '’.-]+$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits, spaces, - ( ) and periods, with an optional + only at the start.
const PHONE_RE = /^\+?[\d\s().-]+$/;

function validate(field: Field, v: Values): string | undefined {
  switch (field) {
    case 'name': {
      const s = v.name.trim();
      if (!s) return 'Please enter your full name.';
      if (s.length < 2 || s.length > 60) return 'Name must be 2–60 characters.';
      if (!NAME_RE.test(s)) return 'Name can only contain letters, spaces, hyphens, apostrophes and periods.';
      return undefined;
    }
    case 'email': {
      const s = v.email.trim().toLowerCase();
      if (!s) return 'Please enter your email address.';
      if (s.length > 100 || !EMAIL_RE.test(s)) return 'Please enter a valid email address (e.g. name@company.com).';
      return undefined;
    }
    case 'phone': {
      const s = v.phone.trim();
      if (!s) return undefined; // optional
      const digits = s.replace(/\D/g, '').length;
      if (!PHONE_RE.test(s) || digits < 10 || digits > 15) return 'Please enter a valid phone number (10–15 digits).';
      return undefined;
    }
    case 'company':
      return v.company.trim().length > 100 ? 'Company name must be 100 characters or fewer.' : undefined;
    case 'service':
      return v.service ? undefined : 'Please select a service.';
    case 'message': {
      const n = v.message.trim().length;
      if (!n) return 'Please enter your message.';
      if (n < 20) return 'Please write at least 20 characters so we can understand your needs.';
      if (n > MSG_MAX) return 'Message must be under 1000 characters.';
      return undefined;
    }
    case 'consent':
      return v.consent ? undefined : 'Please accept the Privacy Policy to continue.';
  }
}

/** Formats a 10-digit number typed without a + as (555) 123-4567. Anything else is left as typed. */
function formatPhone(raw: string) {
  if (raw.includes('+') || !/^[\d\s().-]*$/.test(raw)) return raw;
  const d = raw.replace(/\D/g, '');
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : raw;
}

const serviceLabel = (options: ServiceOption[], slug: string) => options.find((o) => o.value === slug)?.label ?? '';
const subjectFor = (options: ServiceOption[], v: Values) => {
  const service = serviceLabel(options, v.service);
  return `New website enquiry – ${v.name.trim()}${service ? ` (${service})` : ''}`;
};

/** Success popup shown after a submission (10DLC). Closes with the button, ESC or a click on the overlay. */
function SuccessModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus(); } // Close is the only control: keep focus inside
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [onClose]);

  // position: fixed covers the whole viewport (no ancestor of the form creates a containing block or stacking context).
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-synetra-navy/60 p-5 backdrop-blur-sm" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="cf-success-title" aria-describedby="cf-success-text" className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" aria-hidden />
        <h2 id="cf-success-title" className="mt-5 text-2xl font-semibold">Thank you!</h2>
        <p id="cf-success-text" className="mt-3 leading-relaxed text-synetra-slate">Thank you for contacting {site.name}, our team will get in touch with you shortly.</p>
        <button ref={closeRef} type="button" onClick={onClose} className="btn-primary mt-8 w-full justify-center sm:w-auto">Close</button>
      </div>
    </div>
  );
}

/*
 * 10DLC-ORIGINAL: the inline success panel that used to replace the form after a submission.
 * Not rendered now (SuccessModal is used instead). Kept so it can be restored: render
 * <InlineSuccessPanel onReset={reset} /> in place of the form when status === 'success'.
 */
function InlineSuccessPanel({ onReset }: { onReset: () => void }) {
  const successRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { successRef.current?.focus(); }, []);
  return (
    <div className="flex flex-col items-start rounded-[2rem] border border-synetra-line bg-white p-8 sm:p-10" role="status">
      <CheckCircle2 className="h-12 w-12 text-green-600" aria-hidden />
      <h2 ref={successRef} tabIndex={-1} className="mt-5 text-2xl font-semibold outline-none">Thank you!</h2>
      <p className="mt-3 text-synetra-slate">Your enquiry has been received. Our team will get back to you as soon as possible.</p>
      <button type="button" onClick={onReset} className="btn-outline mt-8">Send another message</button>
    </div>
  );
}

/**
 * services: the visible services, passed in by the page.
 * showConsentBox: flags.showPrivacyConsentBox (10DLC: false). While false the old consent checkbox is hidden and not validated.
 */
export default function ContactForm({ services, showConsentBox }: { services: ServiceOption[]; showConsentBox: boolean }) {
  const ORDER = ALL_FIELDS.filter((f) => f !== 'consent' || showConsentBox);
  const options: ServiceOption[] = [...services, { value: 'other', label: 'Other' }];
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const refs = useRef<Partial<Record<Field, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>>>({});
  const botRef = useRef<HTMLInputElement>(null);
  const sendingRef = useRef(false);
  const submitRef = useRef<HTMLButtonElement>(null);
  // Optional SMS consent (10DLC). Never pre-ticked, never validated; sent as "Yes" or "No" with every enquiry.
  const [smsConsent, setSmsConsent] = useState(false);

  // Service pages link here as /contact/?service=<slug>: pre-select that service.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('service');
    if (q && options.some((o) => o.value === q)) setValues((v) => ({ ...v, service: q }));
  }, []);

  const update = (field: Field, value: string | boolean) => {
    const next = { ...values, [field]: value } as Values;
    setValues(next);
    // Once a field has shown an error, re-check it as the user types so the error clears as soon as it's fixed.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: validate(field, next) }));
  };

  const blur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validate(field, values) }));
  };

  const reset = useCallback(() => {
    setValues(EMPTY);
    setSmsConsent(false);
    setTouched({});
    setErrors({});
    setSubmitted(false);
    setStatus('idle');
  }, []);

  // Closing the success popup empties the form and returns focus to the submit button.
  const closeSuccess = useCallback(() => {
    reset();
    requestAnimationFrame(() => submitRef.current?.focus({ preventScroll: true }));
  }, [reset]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return; // no double submits

    const errs = Object.fromEntries(ORDER.map((f) => [f, validate(f, values)])) as Partial<Record<Field, string>>;
    setErrors(errs);
    setTouched(Object.fromEntries(ORDER.map((f) => [f, true])));
    setSubmitted(true);
    const first = ORDER.find((f) => errs[f]);
    if (first) {
      const el = refs.current[first];
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      el?.focus({ preventScroll: true });
      return;
    }

    // Honeypot filled in: almost certainly a bot. Pretend it worked and send nothing.
    if (botRef.current?.value) {
      setStatus('success');
      return;
    }

    sendingRef.current = true;
    setStatus('sending');
    const body = new URLSearchParams({
      'form-name': 'contact',
      'bot-field': '',
      subject: subjectFor(options, values),
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      company: values.company.trim(),
      service: serviceLabel(options, values.service),
      message: values.message.trim(),
      ...(showConsentBox ? { 'privacy-consent': 'yes' } : {}),
      'sms-consent': smsConsent ? 'Yes' : 'No',
    }).toString();
    try {
      const res = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
    } catch {
      setStatus('error'); // the user's input stays in the form
    } finally {
      sendingRef.current = false;
    }
  };

  /* ---------- field helpers (plain functions, not components, so inputs keep focus) ---------- */
  const id = (f: Field) => `cf-${f}`;
  const fieldState = (f: Field) => {
    if (errors[f]) return 'error';
    const filled = f === 'consent' ? values.consent : values[f].trim() !== '';
    return touched[f] && filled && !validate(f, values) ? 'valid' : 'idle';
  };
  const inputClass = (f: Field) => {
    const base = 'mt-2 w-full rounded-2xl border bg-white px-4 py-3.5 text-base text-synetra-ink outline-none transition placeholder:text-synetra-slate/60 focus:ring-4 sm:text-[15px]';
    const state = {
      error: 'border-red-500 focus:border-red-500 focus:ring-red-500/15',
      valid: 'border-green-500/70 focus:border-green-500 focus:ring-green-500/15',
      idle: 'border-synetra-line focus:border-synetra-sky focus:ring-synetra-sky/15',
    }[fieldState(f)];
    return `${base} ${state}`;
  };
  const describedBy = (f: Field, extra?: string) => [errors[f] ? `${id(f)}-error` : '', extra ?? ''].filter(Boolean).join(' ') || undefined;
  const common = (f: TextField) => ({
    id: id(f),
    name: f,
    value: values[f],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => update(f, f === 'phone' ? formatPhone(e.target.value) : e.target.value),
    onBlur: () => blur(f),
    ref: (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null) => { refs.current[f] = el; },
    'aria-invalid': !!errors[f],
    'aria-describedby': describedBy(f),
    className: inputClass(f),
  });
  const err = (f: Field, cls = 'mt-1.5') => (errors[f] ? <p id={`${id(f)}-error`} className={`${cls} text-sm text-red-600`}>{errors[f]}</p> : null);
  const label = 'block text-sm font-semibold text-synetra-navy';
  const req = <span className="text-red-600" aria-hidden> *</span>;
  const msgCount = values.message.trim().length;
  const hasErrors = ORDER.some((f) => errors[f]);

  return (
    <form name="contact" method="POST" onSubmit={submit} noValidate className="relative rounded-[2rem] border border-synetra-line bg-white p-6 sm:p-10">
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="subject" value={subjectFor(options, values)} />
      {/* Honeypot: off-screen (not display:none) so bots fill it in; people never see it */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label>Leave this field empty<input ref={botRef} name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id('name')} className={label}>Full Name{req}</label>
          <input {...common('name')} type="text" autoComplete="name" aria-required="true" placeholder="Jane Smith" />
          {err('name')}
        </div>
        <div>
          <label htmlFor={id('email')} className={label}>Email{req}</label>
          <input {...common('email')} type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} maxLength={100} aria-required="true" placeholder="jane@company.com" />
          {err('email')}
        </div>
        <div>
          <label htmlFor={id('phone')} className={label}>Phone</label>
          <input {...common('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="(555) 123-4567" />
          {err('phone')}
        </div>
        <div>
          <label htmlFor={id('company')} className={label}>Company</label>
          <input {...common('company')} type="text" autoComplete="organization" maxLength={100} placeholder="Company name" />
          {err('company')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id('service')} className={label}>Service of Interest{req}</label>
          <select {...common('service')} aria-required="true">
            <option value="">Select a service</option>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {err('service')}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id('message')} className={label}>Message{req}</label>
          <textarea {...common('message')} aria-describedby={describedBy('message', `${id('message')}-count`)} rows={5} maxLength={MSG_MAX} aria-required="true" placeholder="Tell us about your project, team or challenge…" />
          <div className="mt-1.5 flex items-start justify-between gap-4">
            {err('message', '')}
            <span id={`${id('message')}-count`} className="ml-auto shrink-0 text-xs tabular-nums text-synetra-slate">{msgCount} / {MSG_MAX}</span>
          </div>
        </div>
      </div>

      {/* 10DLC: old privacy consent checkbox, hidden while flags.showPrivacyConsentBox is false (code kept) */}
      {showConsentBox && (
      <div className="mt-5">
        <div className="flex items-start gap-3 text-sm text-synetra-slate">
          <input
            id={id('consent')}
            type="checkbox"
            name="privacy-consent"
            checked={values.consent}
            onChange={(e) => update('consent', e.target.checked)}
            onBlur={() => blur('consent')}
            ref={(el) => { refs.current.consent = el; }}
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy('consent')}
            aria-required="true"
            className={`mt-0.5 h-5 w-5 shrink-0 rounded accent-synetra-blue ${errors.consent ? 'outline outline-2 outline-offset-2 outline-red-500' : ''}`}
          />
          <label htmlFor={id('consent')}>
            I agree to the{' '}
            <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer" className="font-medium text-synetra-blue underline-offset-4 hover:underline">Privacy Policy</a>
            {' '}and consent to {site.name} contacting me about my enquiry.{req}
          </label>
        </div>
        {err('consent')}
      </div>
      )}

      <p className="mt-6 text-sm text-synetra-slate"><span className="text-red-600" aria-hidden>*</span> Required fields</p>

      {submitted && hasErrors && <p role="alert" className="mt-3 text-sm font-medium text-red-600">Please fix the highlighted fields.</p>}
      {status === 'error' && (
        <p role="alert" className="mt-3 flex gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>Something went wrong. Please try again or email us at <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">{site.email}</a></span>
        </p>
      )}

      {/* 10DLC SMS consent: optional checkbox directly above the submit button. Unticked by default, not validated.
          10DLC-ORIGINAL: the same text was a plain paragraph (no checkbox): <p className="mt-5 text-sm leading-relaxed text-synetra-slate">...</p>
          The links sit inside the label; clicking a link opens it and does not toggle the box. */}
      <div className="mt-5 flex items-start gap-3">
        <input
          id="cf-sms-consent"
          type="checkbox"
          name="sms-consent"
          value="yes"
          checked={smsConsent}
          onChange={(e) => setSmsConsent(e.target.checked)}
          className="mt-[0.15rem] h-[18px] w-[18px] shrink-0 cursor-pointer rounded accent-synetra-blue focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-synetra-blue"
        />
        <label htmlFor="cf-sms-consent" className="cursor-pointer text-sm leading-relaxed text-synetra-slate">
          By providing your phone number, you agree to receive a text message from {site.name}. Message and data rates may apply. Message frequency varies. To stop receiving messages, reply 'STOP' at any time. For more information, reply 'HELP'.{' '}
          <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer" className="font-medium text-synetra-blue underline underline-offset-2">Privacy Policy</a>
          {' & '}
          <a href="/terms-of-service/" target="_blank" rel="noopener noreferrer" className="font-medium text-synetra-blue underline underline-offset-2">Terms and Conditions</a>.
        </label>
      </div>

      {/* preventDefault on mousedown: pressing the button doesn't blur the current field first. Otherwise that blur's
          error message can push the button down mid-click so the click misses. Submit validates every field anyway. */}
      <button ref={submitRef} type="submit" onMouseDown={(e) => e.preventDefault()} disabled={status === 'sending'} aria-busy={status === 'sending'} className="btn-primary mt-5 w-full justify-center disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
        {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : <>Send message <ArrowRight className="h-4 w-4" /></>}
      </button>
      {status === 'success' && <SuccessModal onClose={closeSuccess} />}
    </form>
  );
}
