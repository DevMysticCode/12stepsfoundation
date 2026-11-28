import Link from 'next/link';
import type { ReactNode } from 'react';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { ClosingCta, Eyebrow, JsonLd, Photo } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { principles } from '@/content/general';
import { fullAddress, site, telHref } from '@/config/site';

export const metadata = pageMeta({
  title: 'About Us',
  description:
    'Who 12 Steps Nisha Nibarana Kendra in Nayagarh, Odisha is, why it exists, what it believes, and the facts about the centre you can check for yourself.',
  path: '/about',
  image: '/images/hall-prayer-1600.webp',
});

const signName = `12 Steps ${site.centreName}`;

/* The five convictions. Wording unchanged; the first is featured, the next two medium, the last two supporting. */
const beliefs = [
  ['Addiction is a health condition', 'It is not a moral failure or a lack of willpower. Treating it that way opens the door to help rather than shame.'],
  ['Every person is different', 'Different substances, histories, families and strengths. Recovery plans should begin with listening, not with a template.'],
  ['Recovery takes time', 'We do not promise quick fixes or guaranteed outcomes. Honest, patient, long-term support is what we believe in.'],
  ['Families matter', 'Addiction affects everyone close to it. Families deserve support, information and a voice in the journey.'],
  ['Dignity and confidentiality', 'People seeking help are entitled to respect and privacy at every stage.'],
];

/** What this website deliberately leaves out. Each item is something the site itself controls. */
const honesty = [
  ['No guaranteed outcomes', 'Nobody can promise a cure or permanent recovery, so we never will.'],
  ['No invented numbers', 'No success rates, patient counts or years of experience that we cannot show.'],
  ['No borrowed credentials', 'Registrations, staff and qualifications appear only once the centre supplies them.'],
  ['No stories without consent', 'Recovery stories and faces are shown only with clear, informed permission.'],
];

/* Centre facts. Pending items read from site config: once a value is supplied there it moves to "Confirmed" automatically. */
type Fact = { label: string; value: ReactNode; source: string };
const confirmed: Fact[] = [
  { label: 'Name on our signboard', value: <>{signName}<span className="odia" lang="or">{site.centreNameOdia}</span></>, source: 'Centre signage and flyers' },
  { label: 'Website name', value: site.name, source: 'This website' },
  { label: 'Address', value: <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{fullAddress()}<span className="sr-only"> (opens Google Maps in a new tab)</span></a>, source: 'Printed on centre flyers' },
  { label: 'Phone', value: <a href={telHref}>{site.contact.phoneDisplay}</a>, source: 'Printed on centre flyers' },
];
const maybe: { label: string; value: string | null; awaiting: string }[] = [
  { label: 'Registered legal name', value: site.legalName, awaiting: 'The name the centre is legally registered under.' },
  { label: 'Registration', value: site.registration, awaiting: 'Entity type and number, and Mental Healthcare Act registration if held.' },
  { label: 'Year founded', value: site.founded, awaiting: 'When the centre opened its doors.' },
  { label: 'Medical & counselling team', value: site.team, awaiting: 'Names, roles and qualifications, as supplied by the centre.' },
  { label: 'Phone hours', value: site.contact.hours, awaiting: 'When someone is available to answer.' },
];
for (const m of maybe) if (m.value) confirmed.push({ label: m.label, value: m.value, source: 'Supplied by the centre' });
const pending = maybe.filter((m) => !m.value);

export default function About() {
  return (
    <>
      {/* Breadcrumb structured data only; no visible trail on this page. */}
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }])} />

      {/* A. HERO: editorial two-column, light. (The homepage hero is dark with an arched portrait.) */}
      <section className="ab-hero" aria-labelledby="about-title">
        <div className="wrap ab-hero__grid">
          <div className="ab-hero__copy">
            <Eyebrow>About us</Eyebrow>
            <h1 id="about-title" className="display ab-hero__title">
              Because nobody should face addiction <em>alone.</em>
            </h1>
            <p className="lede">
              12Steps Foundation, known at our centre as <strong>{site.centreName}</strong>, is a drug de-addiction and rehabilitation
              centre in {site.address.locality}, {site.address.region}. We exist so that people and families have somewhere honest
              to turn.
            </p>
            <div className="actions">
              <a href={telHref} className="btn btn--primary">Call {site.contact.phoneDisplay}</a>
              <Link href="/contact#get-help" className="btn btn--ghost btn--noarrow">Request a Callback</Link>
            </div>
            <dl className="ab-hero__meta">
              <div><dt>Where</dt><dd>{site.address.lines[0]}, {site.address.locality}</dd></div>
              <div><dt>Our signboard</dt><dd className="odia" lang="or">{site.centreNameOdia}</dd></div>
            </dl>
          </div>
          <figure className="ab-hero__media">
            <Photo
              src="/images/hall-prayer"
              alt="Residents seated together on the floor of the centre's hall for morning prayer, photographed from behind; one wears a 12 Steps T-shirt"
              sizes="(max-width: 900px) 92vw, 520px"
              preload
              position="58% 62%"
            />
            <figcaption className="ab-cap">Morning prayer in our hall, Nayagarh. Photographed from behind to protect privacy.</figcaption>
          </figure>
        </div>
      </section>

      {/* B. WHY WE EXIST: story + highlighted statement + supporting photo */}
      <section className="ab-why section" aria-labelledby="why-title">
        <div className="wrap">
          <div className="ab-why__grid">
            <Reveal className="ab-why__copy">
              <Eyebrow>Our purpose</Eyebrow>
              <h2 id="why-title" className="h2">Why we <em>exist.</em></h2>
              <p className="ab-why__lead">
                Addiction quietly reshapes lives: health, relationships, work, money, self-respect. For families in Odisha, finding
                honest, compassionate help close to home can be hard, and the stigma around addiction makes it harder still.
              </p>
              <blockquote className="ab-quote">
                <p>A place where a person can ask for help without being judged, and where a family can ask questions without being blamed.</p>
              </blockquote>
              <p>Our work is built around dignity, structure, counselling, community and long-term support.</p>
              <p>
                Days at the centre follow a shared routine of prayer, yoga, pranayama, counselling, meals, recreation and group
                sharing, because recovery is built in the details of ordinary days.
              </p>
              <div className="ab-links">
                <Link href="/approach" className="link-arrow">Our recovery approach</Link>
                <Link href="/#env-title" className="link-arrow">A day at the centre</Link>
              </div>
            </Reveal>
            <Reveal delay={120} className="ab-why__media ab-reveal-img">
              <Photo
                src="/images/yoga"
                alt="Residents practising a yoga pose together with hands raised above their heads; faces blurred for privacy"
                sizes="(max-width: 900px) 92vw, 460px"
                position="50% 40%"
              />
              <p className="ab-cap">Morning yoga, part of the daily routine. Faces blurred for privacy.</p>
            </Reveal>
          </div>

          {/* The name, and the principles on the board in the hall */}
          <Reveal className="ab-name">
            <div className="ab-name__intro">
              <p className="ab-name__odia" lang="or">{site.centreNameOdia}</p>
              <p>
                <strong>{site.centreName}</strong> is Odia for “de-addiction centre”: a plain description of what we do, written on our
                signboard as <strong>{signName}</strong>. “12 Steps” refers to the twelve-step path to recovery.
              </p>
            </div>
            <div className="ab-name__board">
              <p className="ab-label">On the 12 Steps board in our hall</p>
              <ul className="ab-principles">{principles.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* C. RECOVERY IS SHARED: anniversary photograph */}
      <section className="ab-shared section" aria-labelledby="shared-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Recovery is shared</Eyebrow>
              <h2 id="shared-title" className="h2">Milestones are marked <em>together.</em></h2>
            </Reveal>
            <Reveal delay={120} className="ab-shared__text">
              <p>
                The centre marks recovery anniversaries together, as a community. In November 2026, Narcotics Anonymous, the worldwide
                fellowship of people in recovery, held a recovery anniversary in our hall.
              </p>
              <p className="ab-shared__fine">NA is an independent fellowship. It is not run by, or affiliated with, the centre.</p>
            </Reveal>
          </div>
          <Reveal as="figure" className="ab-shared__figure ab-reveal-img">
            <Photo
              src="/images/gathering-anniversary"
              alt="Residents and visitors gathered in the centre's hall for a recovery anniversary, with balloons and the 12 Steps board on the wall; faces blurred for privacy"
              sizes="(max-width: 1240px) 100vw, 1144px"
              position="50% 38%"
            />
            <figcaption className="ab-cap ab-cap--rule">
              A Narcotics Anonymous recovery anniversary at the centre, November 2026. Faces are blurred to protect everyone’s privacy.
            </figcaption>
          </Reveal>
        </div>
      </section>

      {/* D. FIVE CONVICTIONS: asymmetric editorial grid */}
      <section className="ab-beliefs section" aria-labelledby="beliefs-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <Eyebrow>What we believe</Eyebrow>
            <h2 id="beliefs-title" className="h2">Five convictions that shape <em>how we work.</em></h2>
          </Reveal>
          <ol className="ab-beliefs__grid">
            {beliefs.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={(i % 3) * 80} className={`belief belief--${i === 0 ? 'lead' : i < 3 ? 'mid' : 'small'}`}>
                <span className="belief__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* E. COMMITMENT TO HONESTY: the strongest moment, deep green */}
      <section className="ab-honesty section on-dark on-dark--deep" aria-labelledby="honesty-title">
        <div className="wrap">
          <Reveal className="ab-honesty__head">
            <Eyebrow>Our commitment to honesty</Eyebrow>
            <h2 id="honesty-title" className="ab-honesty__statement">
              We will not make promises that cannot be <em>kept.</em>
            </h2>
          </Reveal>
          <div className="ab-honesty__body">
            <Reveal className="ab-honesty__copy">
              <p className="ab-honesty__lede">No guaranteed outcomes, no invented statistics, no borrowed credentials.</p>
              <p>
                Everything on this website describes what the centre does and believes. Where details such as clinical staff,
                registrations or specific programme methods are still being confirmed, we say so plainly instead of guessing.
              </p>
              <div className="ab-legend" aria-label="How information is marked on this page">
                <span className="ab-legend__item"><span className="dot dot--ok" aria-hidden="true" />Confirmed by the centre</span>
                <span className="ab-legend__item"><span className="dot dot--wait" aria-hidden="true" />Awaiting confirmation</span>
              </div>
            </Reveal>
            <ol className="ab-honesty__list">
              {honesty.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={(i % 2) * 80}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* F. CENTRE INFORMATION: confirmed vs awaiting confirmation */}
      <section className="ab-centre section" id="centre" aria-labelledby="centre-title">
        <div className="wrap ab-centre__grid">
          <Reveal className="ab-centre__head">
            <Eyebrow>The centre at a glance</Eyebrow>
            <h2 id="centre-title" className="h2">Facts you can <em>check.</em></h2>
            <p className="lede">
              Families are right to ask whether a centre is safe and legitimate. Here is what we can state today. Anything not yet
              confirmed by the centre is marked, never guessed.
            </p>
            <p className="ab-centre__ask">
              A question about anything here? <a href={telHref}>Call {site.contact.phoneDisplay}</a> and ask us directly.
            </p>
          </Reveal>
          <div className="ab-centre__lists">
            <Reveal className="facts facts--ok">
              <h3 className="facts__head"><span className="dot dot--ok" aria-hidden="true" />Confirmed <span className="facts__count">{confirmed.length}</span></h3>
              <dl className="facts__list">
                {confirmed.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}<small>Source: {f.source}</small></dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            {pending.length > 0 && (
              <Reveal delay={100} className="facts facts--wait">
                <h3 className="facts__head"><span className="dot dot--wait" aria-hidden="true" />Awaiting confirmation <span className="facts__count">{pending.length}</span></h3>
                <dl className="facts__list">
                  {pending.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd><span className="tag">To be confirmed</span><small>{f.awaiting}</small></dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* G. CLOSING (shared component, same as every page) */}
      <ClosingCta />
    </>
  );
}
