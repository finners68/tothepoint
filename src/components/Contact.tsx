import { useState, type ChangeEvent, type FormEvent } from 'react';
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
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = 'Please add a valid email address';
  return e;
}

export function composeEmail(f: QuoteForm): { body: string; href: string } {
  const body = [
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `Email: ${f.email}`,
    `Work: ${f.type}`,
    `Location: ${f.where}`,
    '',
    f.message,
  ].join('\n');
  const subject = `Quote request: ${f.type}`;
  const href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { body, href };
}

export default function Contact() {
  const [form, setForm] = useState<QuoteForm>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<{ body: string; href: string } | null>(null);
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');

  const set = (key: keyof QuoteForm) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  // There's no server yet, so the form prepares an email the visitor sends themselves.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const d = composeEmail(form);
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

  return (
    <section className="band scene contact" id="contact">
      <HeroScene />
      <div className="wrap split">
        <div>
          <span className="label eyebrow" style={{ color: '#e4dfb0' }}>Get in touch</span>
          <h2>Get your free quote</h2>
          <p className="body-lg">Tell us a little about the job and we'll get back to you to arrange a free site visit.</p>
          <ul className="ways">
            <li><small className="label">Call or text</small><a href={`tel:${business.phone.dial}`}>{business.phone.display}</a></li>
            <li><small className="label">Email</small><a href={`mailto:${business.email}`}>{business.email}</a></li>
            <li><small className="label">Hours</small><span>{business.hours}</span></li>
          </ul>
          {!business.detailsAreReal && (
            <p className="note">Sample phone number, email and hours: replace them in src/business.ts before going live.</p>
          )}
        </div>

        <form onSubmit={submit} noValidate>
          <h3>Tell us about your project</h3>
          <Field id="name" label="Your name" error={errors.name}>
            <input id="f-name" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
          </Field>
          <Field id="phone" label="Phone">
            <input id="f-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
          </Field>
          <Field id="email" label="Email" error={errors.email} full>
            <input id="f-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
          </Field>
          <Field id="type" label="Type of work">
            <select id="f-type" value={form.type} onChange={set('type')}>
              {workTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field id="where" label="Town or postcode">
            <input id="f-where" autoComplete="postal-code" value={form.where} onChange={set('where')} />
          </Field>
          <Field id="message" label="About the job" full>
            <textarea id="f-message" value={form.message} onChange={set('message')}
              placeholder="Roughly how big, what's there now, and any ideas you have" />
          </Field>
          <div className="full"><button className="btn primary" type="submit">Request my free quote</button></div>

          {draft && (
            <div className="done" role="status">
              <p>
                <b>Nearly there.</b> Your email app should open with this message ready. If it doesn't, copy it and send
                it to {business.email}.
              </p>
              <pre>{draft.body}</pre>
              <div className="row">
                <a className="btn primary" href={draft.href}>Open in email</a>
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

function Field(props: { id: keyof QuoteForm; label: string; error?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={props.full ? 'full' : undefined} htmlFor={`f-${props.id}`}>
      {props.label}
      {props.children}
      {props.error && <span className="err">{props.error}</span>}
    </label>
  );
}
