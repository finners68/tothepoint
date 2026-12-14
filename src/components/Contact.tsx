import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { business } from '../business';
import { workTypes } from '../content';
import StoneTexture from './StoneTexture';

interface QuoteForm {
  name: string;
  phone: string;
  email: string;
  type: string;
  where: string;
  message: string;
}

type Errors = Partial<Record<keyof QuoteForm, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const empty: QuoteForm = { name: '', phone: '', email: '', type: workTypes[0], where: '', message: '' };

function validate(f: QuoteForm): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Please add your name';
  const email = f.email.trim();
  if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = 'Please check your email address';
  if (!f.phone.trim() && !email) e.phone = 'Please add a phone number or email so we can get back to you';
  return e;
}

/** The enquiry as plain text, used for the email fallback and the copy button. */
export function composeMessage(f: QuoteForm): { body: string; href: string } {
  const body = [
    'Quote enquiry from the website',
    '',
    `Name: ${f.name}`,
    f.phone && `Phone: ${f.phone}`,
    f.email && `Email: ${f.email}`,
    `Work: ${f.type}`,
    f.where && `Location: ${f.where}`,
    f.message && `\n${f.message}`,
  ].filter(Boolean).join('\n');
  const to = business.email ?? '';
  const subject = encodeURIComponent(`Quote request: ${f.type}`);
  return { body, href: `mailto:${to}?subject=${subject}&body=${encodeURIComponent(body)}` };
}

type SendResult = { ok: true } | { ok: false; reason: string };

/** Sends the enquiry through Web3Forms, which emails it to the business. */
async function sendEnquiry(f: QuoteForm): Promise<SendResult> {
  if (!business.web3formsKey) return { ok: false, reason: 'No form key set' };
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: business.web3formsKey,
      subject: `New quote enquiry: ${f.type}${f.where ? ` (${f.where})` : ''}`,
      from_name: 'To The Point website',
      ...(f.email.trim() ? { replyto: f.email.trim() } : {}),
      Name: f.name.trim(),
      Phone: f.phone.trim() || 'Not given',
      Email: f.email.trim() || 'Not given',
      'Type of work': f.type,
      Location: f.where.trim() || 'Not given',
      Message: f.message.trim() || 'No details given',
    }),
  });
  const data: { success?: boolean; message?: string } = await res.json().catch(() => ({}));
  if (res.ok && data.success === true) return { ok: true };
  return { ok: false, reason: `${res.status}${data.message ? `: ${data.message}` : ''}` };
}

export default function Contact() {
  const [form, setForm] = useState<QuoteForm>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [reason, setReason] = useState('');
  const [bot, setBot] = useState(false);
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');

  const set = (key: keyof QuoteForm) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => (er[key] || (key === 'email' && er.phone) ? { ...er, [key]: undefined, ...(key === 'email' ? { phone: undefined } : {}) } : er));
    if (status === 'failed') setStatus('idle');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(form);
    setErrors(found);
    const first = (Object.keys(found) as (keyof QuoteForm)[])[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    // A ticked spam trap means a bot: show success, send nothing.
    if (bot) {
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      const r = await sendEnquiry(form);
      setReason(r.ok ? '' : r.reason);
      setStatus(r.ok ? 'sent' : 'failed');
    } catch (err) {
      setReason(err instanceof Error ? `Could not connect (${err.message})` : 'Could not connect');
      setStatus('failed');
    }
  };

  const fallback = composeMessage(form);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fallback.body);
      setCopied('done');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <section className="band scene contact" id="contact">
      <StoneTexture />
      <div className="wrap split">
        <div>
          <span className="label eyebrow" style={{ color: '#e4dfb0' }}>Get in touch</span>
          <h2>Request a free, no-obligation quote</h2>
          <p className="body-lg">
            Tell us about your project and we'll arrange a convenient time to visit, discuss your requirements and
            provide a quote.
          </p>
          <ul className="ways">
            <li><small className="label">Telephone</small><a href={`tel:${business.phone.dial}`}>{business.phone.display}</a></li>
            {business.email && (
              <li><small className="label">Email</small><a href={`mailto:${business.email}`}>{business.email}</a></li>
            )}
            {business.facebook && (
              <li><small className="label">Message us</small><a href={business.facebook} target="_blank" rel="noreferrer">On Facebook</a></li>
            )}
            <li><small className="label">Based in</small><span>{business.area}</span></li>
          </ul>
        </div>

        {status === 'sent' ? (
          <div className="form sent" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
            <h3>Thank you, {form.name.trim().split(' ')[0]}</h3>
            <p>
              Your enquiry has been sent. We'll be in touch shortly to arrange a site visit. If it's urgent, call us on{' '}
              <a href={`tel:${business.phone.dial}`}>{business.phone.display}</a>.
            </p>
            <button className="link" type="button" onClick={() => { setForm(empty); setStatus('idle'); }}>
              Send another enquiry <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <h3>Project enquiry</h3>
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
                placeholder="Approximate size, what's there now, and what you have in mind" />
            </Field>
            {/* Hidden from people; spam bots tick it, and Web3Forms then discards the submission. */}
            <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
              checked={bot} onChange={(e) => setBot(e.target.checked)} />
            <div className="full">
              <button className="btn primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send enquiry'}
              </button>
            </div>

            {status === 'failed' && (
              <div className="done" role="alert">
                <p>
                  <b>Sorry, your enquiry couldn't be sent just now.</b> Please call us on {business.phone.display}, or
                  email it to {business.email} instead. Your details are below, ready to copy.
                </p>
                <pre>{fallback.body}</pre>
                {reason && <p className="why">Error details: {reason}</p>}
                <div className="row">
                  {business.email && <a className="btn primary" href={fallback.href}>Open in email</a>}
                  <button className="link" type="button" onClick={copy}>
                    {copied === 'done' ? 'Copied' : copied === 'failed' ? 'Select the text above to copy' : 'Copy message'}
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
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
