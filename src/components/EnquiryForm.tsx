'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { callbackTimes, enquiryFor, languages, validateEnquiry, type FieldErrors } from '@/lib/enquiry';
import { site, telHref, whatsappHref } from '@/config/site';

type State = 'idle' | 'sending' | 'sent' | 'error';
type Field = keyof FieldErrors;

const MESSAGE_MAX = 400;

/** Field order, used for the error summary and to move focus to the first problem. */
const order: Field[] = ['name', 'phone', 'forWhom', 'callbackTime', 'language', 'message', 'consent'];

export default function EnquiryForm({ heading = 'Request a confidential callback' }: { heading?: string }) {
  const uid = useId();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<State>('idle');
  const [serverMsg, setServerMsg] = useState('');
  const [msgLen, setMsgLen] = useState(0);
  const successRef = useRef<HTMLDivElement>(null);

  // Move focus to the confirmation so screen-reader and keyboard users know the request went through.
  useEffect(() => {
    if (state === 'sent') successRef.current?.focus();
  }, [state]);

  function focusField(form: HTMLFormElement, name: Field) {
    const el = form.elements.namedItem(name);
    if (el instanceof RadioNodeList) (el[0] as HTMLElement | undefined)?.focus();
    else (el as HTMLElement | null)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: fd.get('name'),
      phone: fd.get('phone'),
      forWhom: fd.get('forWhom'),
      callbackTime: fd.get('callbackTime'),
      language: fd.get('language'),
      message: fd.get('message'),
      consent: fd.get('consent') === 'on',
      website: fd.get('website'), // honeypot
    };
    const check = validateEnquiry(payload);
    if (!check.ok) {
      setErrors(check.errors);
      setState('idle');
      const first = order.find((k) => check.errors[k]);
      if (first) focusField(form, first);
      return;
    }
    setErrors({});
    setState('sending');
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setState('sent');
      } else {
        if (json.errors) setErrors(json.errors);
        setServerMsg(json.message ?? 'Something went wrong.');
        setState('error');
      }
    } catch {
      setServerMsg('We could not reach the server. Please check your connection, or call us directly.');
      setState('error');
    }
  }

  /** Clear a field's error as soon as the visitor changes it. */
  function onChange(e: FormEvent<HTMLFormElement>) {
    const t = e.target as HTMLInputElement;
    if (t.name === 'message') setMsgLen(t.value.length);
    const name = t.name as Field;
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  if (state === 'sent') {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={successRef}>
        <span className="form-success__mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <h3>Thank you. We have your request.</h3>
        <p>
          A member of the team will call you back on the number you gave. We will try to call at the time you chose, but we cannot promise an
          exact time, and callbacks are not instant.
        </p>
        <p>
          If you would rather talk sooner, call <a href={telHref}>{site.contact.phoneDisplay}</a> or{' '}
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
        </p>
        <p className="form-success__emergency">
          If this is a medical emergency, call <a href="tel:112">{site.emergency.number}</a> now rather than waiting.
        </p>
      </div>
    );
  }

  const errId = (k: Field) => `${uid}-${k}-err`;
  const describe = (k: Field, ...extra: string[]) => [...extra, errors[k] ? errId(k) : ''].filter(Boolean).join(' ') || undefined;
  const errorCount = Object.keys(errors).length;

  const choice = (name: Field, legend: string, options: readonly string[], compact = false) => (
    <fieldset
      className={`choice${compact ? ' choice--compact' : ''}`}
      aria-invalid={!!errors[name] || undefined}
      aria-describedby={describe(name)}
    >
      <legend>{legend}</legend>
      <div className="choice__options">
        {options.map((o) => (
          <label key={o} className="choice__opt">
            <input type="radio" name={name} value={o} required />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {errors[name] && <p className="field__err" id={errId(name)}>{errors[name]}</p>}
    </fieldset>
  );

  return (
    <form className="form" onSubmit={onSubmit} onChange={onChange} noValidate aria-labelledby={`${uid}-h`} aria-busy={state === 'sending'}>
      <div className="form__head">
        <h2 id={`${uid}-h`} className="form__title">{heading}</h2>
        <p className="form__intro">All fields are required unless marked optional.</p>
      </div>

      <p className="form__notice" id={`${uid}-notice`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8.5 10.5V7.75a3.5 3.5 0 0 1 7 0v2.75" /></svg>
        <span>
          <strong>Please do not share medical details here.</strong> Leave out diagnoses, medicines and other sensitive personal information.
          You can talk these through by phone when you are ready.
        </span>
      </p>

      {errorCount > 0 && (
        <div className="form-alert" role="alert">
          {errorCount === 1 ? 'Please check the highlighted field below.' : `Please check the ${errorCount} highlighted fields below.`}
        </div>
      )}

      <fieldset className="form__group">
        <legend className="form__legend"><span>01</span>Your details</legend>
        <div className="field">
          <label htmlFor={`${uid}-name`}>Your name</label>
          <input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={describe('name', `${uid}-name-hint`)}
          />
          <p className="field__hint" id={`${uid}-name-hint`}>A first name is enough.</p>
          {errors.name && <p className="field__err" id={errId('name')}>{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor={`${uid}-phone`}>Mobile number</label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={!!errors.phone || undefined}
            aria-describedby={describe('phone', `${uid}-phone-hint`)}
          />
          <p className="field__hint" id={`${uid}-phone-hint`}>10-digit Indian mobile number. Used only to contact you about your enquiry.</p>
          {errors.phone && <p className="field__err" id={errId('phone')}>{errors.phone}</p>}
        </div>
      </fieldset>

      <fieldset className="form__group">
        <legend className="form__legend"><span>02</span>About the call</legend>
        {choice('forWhom', 'This is for', enquiryFor)}
        {choice('callbackTime', 'Best time to call', callbackTimes, true)}
        {choice('language', 'Preferred language', languages, true)}
      </fieldset>

      <fieldset className="form__group">
        <legend className="form__legend"><span>03</span>Anything else</legend>
        <div className="field">
          <label htmlFor={`${uid}-message`}>Anything you would like us to know <span className="opt">(optional)</span></label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={3}
            maxLength={MESSAGE_MAX}
            aria-describedby={describe('message', `${uid}-message-hint`, `${uid}-notice`)}
          />
          <p className="field__hint field__hint--split" id={`${uid}-message-hint`}>
            <span>For example, a question you would like answered. No medical details, please.</span>
            <span className="field__count" aria-hidden="true">{msgLen}/{MESSAGE_MAX}</span>
          </p>
          {errors.message && <p className="field__err" id={errId('message')}>{errors.message}</p>}
        </div>
      </fieldset>

      {/* Honeypot: hidden from people and assistive technology, visible to bots */}
      <div className="hp" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="field field--check">
        <input
          id={`${uid}-consent`}
          name="consent"
          type="checkbox"
          required
          aria-invalid={!!errors.consent || undefined}
          aria-describedby={describe('consent')}
        />
        <label htmlFor={`${uid}-consent`}>
          I am happy for the team to contact me on this number about my enquiry. I have read the <Link href="/privacy">Privacy Policy</Link>.
        </label>
        {errors.consent && <p className="field__err" id={errId('consent')}>{errors.consent}</p>}
      </div>

      {state === 'error' && (
        <div className="form-error" role="alert">
          <p><strong>{serverMsg}</strong></p>
          <p>
            You can always reach us by phone on <a href={telHref}>{site.contact.phoneDisplay}</a> or{' '}
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
          </p>
        </div>
      )}

      <button type="submit" className="btn btn--primary btn--block form__submit" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Request a callback'}
      </button>
      <p className="form__fine">
        This form is not monitored for emergencies. In an emergency call <a href="tel:112">{site.emergency.number}</a>.
      </p>
    </form>
  );
}
