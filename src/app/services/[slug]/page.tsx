import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, ClosingCta, EmergencyNotice, Eyebrow, Photo } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { AVAILABILITY_NOTE, serviceHref, services, type Service } from '@/content/services';
import { site, telHref, whatsappHref } from '@/config/site';

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

const get = (slug: string) => services.find((s) => s.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = get((await params).slug);
  if (!s) return {};
  return pageMeta({
    title: s.title,
    description: `${s.summary} Information and guidance from 12Steps Foundation, Nayagarh, Odisha.`,
    path: `/services/${s.slug}`,
  });
}

function HelpPanel({ s }: { s: Service }) {
  return (
    <aside className="panel" aria-label="Get guidance">
      <h2>Speak with our team</h2>
      <p>Ask about {s.kicker.toLowerCase()} support. A first conversation is confidential and carries no obligation.</p>
      <a href={telHref} className="btn btn--accent">Call {site.contact.phoneDisplay}</a>
      <a href={whatsappHref(`Hello, I would like to ask about ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light btn--noarrow">WhatsApp</a>
      <Link href="/contact#get-help" className="btn btn--ghost-light btn--noarrow">Request a callback</Link>
    </aside>
  );
}

function Related({ s }: { s: Service }) {
  const items = s.related.map((slug) =>
    slug === 'for-families' ? { title: 'Support for families', href: '/for-families' } : { title: get(slug)!.title, href: serviceHref(slug) },
  );
  return (
    <section className="related section">
      <div className="wrap">
        <h2 className="h3">Related support</h2>
        <div className="related__list">
          {items.map((i) => (
            <Link key={i.href} href={i.href}><span>{i.title}</span><span aria-hidden="true">→</span></Link>
          ))}
        </div>
        <Link href="/services" className="link-arrow related__back">All programs &amp; services</Link>
      </div>
    </section>
  );
}

function Caution({ s }: { s: Service }) {
  return s.caution ? (
    <div className="emergency svc-caution" role="note"><strong>Important safety information</strong><span>{s.caution}</span></div>
  ) : null;
}

function Guidance({ s }: { s: Service }) {
  return (
    <div className="svc-guidance">
      <h2>How to seek professional guidance</h2>
      <ul className="checks">{s.guidance.map((g) => <li key={g}>{g}</li>)}</ul>
      <Caution s={s} />
      <p className="note">{AVAILABILITY_NOTE}</p>
    </div>
  );
}

/* Variant A: long-form text beside a sticky help panel */
function Split({ s }: { s: Service }) {
  return (
    <>
      <section className="page-hero page-hero--ivory">
        <div className="wrap split">
          <div><Eyebrow>{s.kicker}</Eyebrow><h1 className="display">{s.title}</h1><p className="lede">{s.summary}</p></div>
          {s.image && <Photo src={s.image.src} alt={s.image.alt} sizes="(max-width: 899px) 100vw, 40vw" position="50% 55%" preload />}
        </div>
      </section>
      <section className="section">
        <div className="wrap svc-split">
          <div className="prose">
            {s.intro.map((p) => <p key={p}>{p}</p>)}
            <p className="pull">{s.pullQuote}</p>
            <h2>Who may benefit</h2>
            <ul className="checks">{s.who.map((w) => <li key={w}>{w}</li>)}</ul>
            <h2>What the support involves</h2>
            {s.involves.map((i) => <div key={i.title}><h3>{i.title}</h3><p>{i.text}</p></div>)}
            <Guidance s={s} />
          </div>
          <div className="svc-split__aside"><HelpPanel s={s} /><EmergencyNotice compact /></div>
        </div>
      </section>
    </>
  );
}

/* Variant B: numbered stages */
function Journey({ s }: { s: Service }) {
  return (
    <>
      <section className="page-hero page-hero--sage">
        <div className="wrap">
          <Eyebrow>{s.kicker}</Eyebrow>
          <h1 className="display">{s.title}</h1>
          <p className="lede">{s.summary}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap cols2">
          <Reveal className="prose">
            {s.intro.map((p) => <p key={p}>{p}</p>)}
            <h2>Who may benefit</h2>
            <ul className="checks">{s.who.map((w) => <li key={w}>{w}</li>)}</ul>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="h3 svc-steps-title">What the process involves</h2>
            <ol className="timeline">{s.involves.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ol>
          </Reveal>
        </div>
      </section>
      <section className="section on-dark">
        <div className="wrap cols2">
          <p className="pull">{s.pullQuote}</p>
          <div className="prose">
            <h2>How to seek professional guidance</h2>
            <ul className="checks">{s.guidance.map((g) => <li key={g}>{g}</li>)}</ul>
            <div className="actions">
              <a href={telHref} className="btn btn--accent">Call {site.contact.phoneDisplay}</a>
              <Link href="/contact#get-help" className="btn btn--ghost-light btn--noarrow">Request a callback</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section--compact">
        <div className="wrap wrap--narrow">
          {s.caution ? <Caution s={s} /> : <EmergencyNotice compact />}
          <p className="note">{AVAILABILITY_NOTE}</p>
        </div>
      </section>
    </>
  );
}

/* Variant C: statement-led, on forest */
function Statement({ s }: { s: Service }) {
  return (
    <>
      <section className="page-hero page-hero--forest hero-dark on-dark">
        <div className="wrap">
          <Eyebrow>{s.kicker}</Eyebrow>
          <h1 className="display">{s.title}</h1>
          <p className="pull">{s.pullQuote}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap cols2">
          <Reveal className="prose"><p className="lede">{s.summary}</p>{s.intro.map((p) => <p key={p}>{p}</p>)}</Reveal>
          <Reveal delay={100}>
            <h2 className="h3 svc-steps-title">Who may benefit</h2>
            <ul className="checks">{s.who.map((w) => <li key={w}>{w}</li>)}</ul>
          </Reveal>
        </div>
      </section>
      <section className="section section--sage">
        <div className="wrap">
          <h2 className="h2 sec-head">What the support involves</h2>
          <ol className="svc-involves">
            {s.involves.map((i, n) => (
              <Reveal as="li" key={i.title} delay={(n % 3) * 60}>
                <span className="svc-involves__n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap svc-split">
          <div className="prose"><Guidance s={s} /></div>
          <div className="svc-split__aside"><HelpPanel s={s} /></div>
        </div>
      </section>
    </>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = get((await params).slug);
  if (!s) notFound();
  return (
    <>
      <Breadcrumbs trail={[{ name: 'Programs & Services', path: '/services' }, { name: s.title, path: `/services/${s.slug}` }]} />
      {s.variant === 'split' && <Split s={s} />}
      {s.variant === 'journey' && <Journey s={s} />}
      {s.variant === 'statement' && <Statement s={s} />}
      <Related s={s} />
      <ClosingCta />
    </>
  );
}
