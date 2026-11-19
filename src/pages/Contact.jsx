import Arrow from '../components/Arrow.jsx';
import { useEffect, useRef, useState } from 'react';
import { contactEmail } from '../site.js';
import { limits, validateContact } from '../../shared/contact.js';

const empty = { name: '', email: '', message: '' };

function emailDraft({ name, email, message }) {
  const text = [message.trim(), '', name.trim(), email.trim()].join('\n').trim();
  return `mailto:${contactEmail}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(text.toWellFormed())}`;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [available, setAvailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const form = useRef(null);
  const submitting = useRef(false);
  const idempotency = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/contact', { signal: controller.signal, cache: 'no-store' })
      .then((response) => response.ok ? response.json() : null)
      .then((result) => setAvailable(result?.available === true))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  function update(event) {
    const { name, value } = event.target;
    idempotency.current = null;
    setValues((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
    if (status) setStatus(null);
  }

  function showErrors(nextErrors) {
    setErrors(nextErrors);
    form.current?.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
  }

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;

    const { fields, errors: nextErrors } = validateContact(values);
    if (Object.keys(nextErrors).length) {
      showErrors(nextErrors);
      return;
    }
    if (!available) {
      window.location.href = emailDraft(fields);
      return;
    }

    submitting.current = true;
    setBusy(true);
    setStatus(null);
    idempotency.current ??= crypto.randomUUID();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': idempotency.current },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({ ...fields, website: form.current?.elements.namedItem('website').value }),
      });
      const result = await response.json();
      if (response.ok && result.sent === true) {
        setValues(empty);
        idempotency.current = null;
        setStatus({ text: 'Message sent. Thanks for reaching out!' });
      } else if (response.status === 422 && result.errors) {
        showErrors(result.errors);
      } else {
        if (response.status === 503) setAvailable(false);
        setStatus({ error: true, text: result.error ?? 'The message could not be sent. Please try again or email me directly.' });
      }
    } catch {
      setStatus({ error: true, text: 'The message could not be sent. Please try again or email me directly.' });
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  const fields = [
    { name: 'name', label: 'Name', autoComplete: 'name', type: 'text' },
    { name: 'email', label: 'Email address', autoComplete: 'email', type: 'email' },
  ];

  return (
    <div className="wrap page contact-grid">
      <header className="page-intro">
        <h1>Get in touch</h1>
        <p className="lead">Reach out about software engineering roles, research, or something you’d like to build together.</p>
        <a className="text-link email-link" href={`mailto:${contactEmail}`}>{contactEmail} <Arrow diagonal /></a>
      </header>
      <form className="contact-form" ref={form} onSubmit={submit} noValidate aria-busy={busy}>
        {fields.map(({ name, label, type, autoComplete }) => (
          <div className="field" key={name}>
            <label htmlFor={name}>{label}</label>
            <input id={name} name={name} type={type} autoComplete={autoComplete} readOnly={busy} required maxLength={limits[name]} value={values[name]} onChange={update}
              aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} />
            {errors[name] && <p className="field-error" id={`${name}-error`} role="alert">{errors[name]}</p>}
          </div>
        ))}
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="6" readOnly={busy} maxLength={limits.message} required value={values.message} onChange={update}
            aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error message-count' : 'message-count'} />
          <span className="field-hint" id="message-count">{values.message.length.toLocaleString()} / {limits.message.toLocaleString()} characters</span>
          {errors.message && <p className="field-error" id="message-error" role="alert">{errors.message}</p>}
        </div>
        <div hidden><label htmlFor="website">Leave this blank</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="contact-submit">
          <button type="submit" className="button button-primary" disabled={busy}>
            {busy ? 'Sending…' : available ? 'Send message' : 'Open email draft'}
            {!busy && <Arrow />}
          </button>
          {!available && !status && <p className="field-hint">Opens a draft in your email app for you to send.</p>}
          {status && <p role={status.error ? 'alert' : 'status'} className={status.error ? 'field-error' : 'form-success'}>{status.text}</p>}
          {status?.error && <a className="text-link" href={emailDraft(values)}>Open this message in your email app <Arrow diagonal /></a>}
        </div>
      </form>
    </div>
  );
}
