import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { business } from '../business';
import { workTypes } from '../content';
import HeroScene from './HeroScene';

interface QuoteForm {
  name: string;
  phone: string;
  email: string;
  type: string;
  where: string;
  message: string;
}

type Errors = Partial<Record<keyof QuoteForm, string>>;

const empty: QuoteForm = { name: '', phone: '', email: '', type: workTypes[0], where: '', message: '' };

function validate(f: QuoteForm): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Please add your name';
  const email = f.email.trim();
  if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = 'Please check your email address';
  if (!f.phone.trim() && !email) e.phone = 'Please add a phone number or email so we can get back to you';
  return e;
}

/**
 * There's no server, so the form prepares a message the visitor sends themselves:
 * an email if the business has an address, otherwise a text message to the phone.
 */
export function composeMessage(f: QuoteForm): { body: string; href: string; via: 'email' | 'text' } {
  const body = [
    `Hi ${business.phone.contact}, I'd like a quote please.`,
    '',
    `Name: ${f.name}`,
    f.phone && `Phone: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    `Work: ${f.type}`,
    f.where && `Location: ${f.where}`,
    f.message && `\n${f.message}`,
  ].filter(Boolean).join('\n');
  if (business.email) {
    const subject = encodeURIComponent(`Quote request: ${f.type}`);
    return { body, via: 'email', href: `mailto:${business.email}?subject=${subject}&body=${encodeURIComponent(body)}` };
  }
  return { body, via: 'text', href: `sms:${business.phone.dial}?&body=${encodeURIComponent(body)}` };
}

export default function Contact() {
  const [form, setForm] = useState<QuoteForm>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<ReturnType<typeof composeMessage> | null>(null);
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');

  const set = (key: keyof QuoteForm) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => (er[key] || (key === 'email' && er.phone) ? { ...er, [key]: undefined, ...(key === 'email' ? { phone: undefined } : {}) } : er));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = (Object.keys(found) as (keyof QuoteForm)[])[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const d = composeMessage(form);
    setDraft(d);
    setCopied('idle');
    window.location.href = d.href;
  };

  const copy = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.body);
      setCopied('done');
    } catch {
      setCopied('failed');
    }
  };

  const via = business.email ? 'email' : 'text';

  return (
    <section className="band scene contact" id="contact">
      <HeroScene />
      <div className="wrap split">
        <div>
          <span className="label eyebrow" style={{ color: '#e4dfb0' }}>Get in touch</span>
          <h2>Get your free, no-obligation quote</h2>
          <p className="body-lg">
            Got a job that needs doing, something you've been putting off, or just an idea you'd like to discuss?
            We'd be more than happy to come and have a look.
          </p>
          <ul className="ways">
            <li>
              <small className="label">Give us a ring (you'll be speaking to {business.phone.contact})</small>
              <a href={`tel:${business.phone.dial}`}>{business.phone.display}</a>
            </li>
            {business.email && (
              <li><small className="label">Email</small><a href={`mailto:${business.email}`}>{business.email}</a></li>
            )}
            {business.facebook && (
              <li><small className="label">Message us</small><a href={business.facebook} target="_blank" rel="noreferrer">On Facebook</a></li>
            )}
            <li><small className="label">Based in</small><span>{business.area}</span></li>
          </ul>
        </div>

        <form onSubmit={submit} noValidate>
          <h3>Tell us about your job</h3>
          <Field id="name" label="Your name" error={errors.name}>
            <input id="f-name" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
          </Field>
          <Field id="phone" label="Phone" error={errors.phone}>
            <input id="f-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
          </Field>
          <Field id="email" label="Email (optional)" error={errors.email} full>
            <input id="f-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
          </Field>
          <Field id="type" label="Type of work">
            <select id="f-type" value={form.type} onChange={set('type')}>
              {workTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field id="where" label="Town or village">
            <input id="f-where" autoComplete="address-level2" value={form.where} onChange={set('where')} />
          </Field>
          <Field id="message" label="About the job" full>
            <textarea id="f-message" value={form.message} onChange={set('message')}
              placeholder="Roughly how big, what's there now, and any ideas you have" />
          </Field>
          <div className="full">
            <button className="btn primary" type="submit">{via === 'email' ? 'Email my enquiry' : `Text my enquiry to ${business.phone.contact}`}</button>
            <p className="hint">
              {via === 'email'
                ? 'This opens your email app with your details filled in, ready to send.'
                : `This opens your messages app with your details filled in, ready to send to ${business.phone.contact}.`}
            </p>
          </div>

          {draft && (
            <div className="done" role="status">
              <p>
                <b>Nearly there.</b> Your {draft.via === 'email' ? 'email' : 'messages'} app should open with this
                ready to send. If it doesn't, copy it and send it to{' '}
                {draft.via === 'email' ? business.email : `${business.phone.contact} on ${business.phone.display}`}.
              </p>
              <pre>{draft.body}</pre>
              <div className="row">
                <a className="btn primary" href={draft.href}>{draft.via === 'email' ? 'Open in email' : 'Open in messages'}</a>
                <button className="link" type="button" onClick={copy}>
                  {copied === 'done' ? 'Copied' : copied === 'failed' ? 'Select the text above to copy' : 'Copy message'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field(props: { id: keyof QuoteForm; label: string; error?: string; full?: boolean; children: ReactNode }) {
  return (
    <label className={props.full ? 'full' : undefined} htmlFor={`f-${props.id}`}>
      {props.label}
      {props.children}
      {props.error && <span className="err">{props.error}</span>}
    </label>
  );
}
