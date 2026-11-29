import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { site, telHref, whatsappHref } from '@/config/site';
import { breadcrumbJsonLd } from '@/lib/seo';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Breadcrumb structured data only; no visible trail is rendered above the hero. */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, ...trail])} />;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

/** A centre photograph that fills its frame. The frame's aspect ratio comes from CSS unless `ratio` is given. */
export function Photo({
  src, alt, sizes, caption, className = '', preload = false, ratio, position,
}: {
  src: string; alt: string; sizes: string; caption?: string; className?: string; preload?: boolean; ratio?: string; position?: string;
}) {
  return (
    <figure className={`photo ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <Image
        src={`${src}-1600.webp`}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        style={{ objectFit: 'cover', objectPosition: position ?? 'center' }}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Jump links to the chapters of a long page. */
export function OnThisPage({ links }: { links: readonly { href: string; label: string }[] }) {
  return (
    <nav className="toc" aria-label="On this page">
      <p className="label">On this page</p>
      <ol>
        {links.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ol>
    </nav>
  );
}

/** Short inline warning, used beside articles and service details. */
export function EmergencyNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`emergency${compact ? ' emergency--compact' : ''}`} role="note" aria-label="Medical emergency information">
      <strong>In a medical emergency, do not wait for a callback.</strong>
      <span>
        For overdose, seizures, severe withdrawal, collapse or risk of self-harm, call{' '}
        <a href="tel:112">{site.emergency.number}</a> ({site.emergency.label}) or go to the nearest hospital. Website enquiries are
        not an emergency service.
      </span>
    </aside>
  );
}

/** Full emergency section, shared by Programs & Services, For Families and Contact. */
export function EmergencyPanel({ id = 'emergency', withStoppingNote = false }: { id?: string; withStoppingNote?: boolean }) {
  return (
    <section id={id} className="sos section--compact" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="sos__panel">
          <a href="tel:112" className="sos__call" aria-label={`Call ${site.emergency.number}, ${site.emergency.label}`}>
            <span className="sos__label">Medical emergency</span>
            <span className="sos__num">{site.emergency.number}</span>
            <span className="sos__what">{site.emergency.label}</span>
          </a>
          <div className="sos__body">
            <h2 id={`${id}-title`} className="sos__title">In a medical emergency, do not wait for a callback.</h2>
            <p>Call {site.emergency.number} or go to the nearest hospital straight away if someone:</p>
            <ul className="sos__list">
              <li>may have overdosed (unresponsive, very slow or noisy breathing, blue lips)</li>
              <li>is having a seizure, has collapsed or has chest pain</li>
              <li>has severe withdrawal (confusion, hallucinations, a very fast heart rate, or cannot keep fluids down)</li>
              <li>is at risk of harming themselves. Stay with them until help arrives.</li>
            </ul>
            {withStoppingNote && (
              <p className="sos__before">
                <strong>Before stopping alcohol or sedatives.</strong> Stopping suddenly after heavy, long-term use can cause serious
                withdrawal. Ask a doctor first.
              </p>
            )}
            <p className="sos__fine">
              This website and its forms are not an emergency service, and a callback may not be immediate. This is general safety
              information and does not replace advice from a doctor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClosingCta({
  title = 'Start with a conversation.',
  text = 'If you or someone you love is struggling, call or send us a message. We will listen, answer your questions and explain what could happen next.',
}: { title?: string; text?: string }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="wrap closing__grid">
        <div className="closing__copy">
          <h2 id="closing-title" className="display">{title}</h2>
          <p className="lede">{text}</p>
          <p className="closing__note">Free to enquire. Your call or message is treated in confidence.</p>
        </div>
        <div className="closing__panel">
          <p className="closing__label">Speak with our team</p>
          <a href={telHref} className="closing__call">
            <span className="closing__call-label">Call</span>
            <span className="closing__call-num">{site.contact.phoneDisplay}</span>
          </a>
          <div className="closing__actions">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light btn--noarrow">WhatsApp</a>
            <Link href="/contact#get-help" className="btn btn--ghost-light btn--noarrow">Request a callback</Link>
          </div>
          <p className="closing__emergency">In a medical emergency, call <a href="tel:112">{site.emergency.number}</a>.</p>
        </div>
      </div>
    </section>
  );
}

export function PlaceholderNote({ children }: { children: ReactNode }) {
  return <p className="placeholder-note"><span>To be confirmed</span>{children}</p>;
}
