import Image from 'next/image';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import JourneyMap from '@/components/JourneyMap';
import Faq from '@/components/Faq';
import { ClosingCta, EmergencyNotice, Eyebrow, Photo } from '@/components/ui';
import { familyService, serviceHref, services } from '@/content/services';
import { familySigns } from '@/content/general';
import { site, telHref, whatsappHref } from '@/config/site';
import './home.css';

export const metadata = pageMeta({
  title: '12Steps Foundation: Addiction Recovery & Rehabilitation in Nayagarh, Odisha',
  description:
    'Drug and alcohol de-addiction and rehabilitation at 12 Steps Nisha Nibarana Kendra, Nayagarh, Odisha: counselling, a structured daily routine, family guidance and aftercare.',
  path: '/',
});

/* Services: one entry per real page, eight in all. The two substance-specific programmes lead; the others are grouped
   beneath them. `pending` mirrors `evidence: 'to-confirm'` and is always shown as awaiting confirmation. */
const bySlug = (slug: string) => services.find((s) => s.slug === slug)!;
const toRow = (slug: string) => {
  const s = bySlug(slug);
  return { href: serviceHref(s.slug), title: s.title, summary: s.summary, pending: s.evidence === 'to-confirm' };
};
const primaryServices = ['alcohol-addiction-treatment', 'drug-addiction-treatment'].map(bySlug);
const serviceGroups = [
  { label: 'Care & therapy', items: ['counselling-therapy', 'detoxification-medical-support', 'mental-health-dual-diagnosis'].map(toRow) },
  {
    label: 'Rebuilding life & family',
    items: [
      ...['rehabilitation-aftercare', 'relapse-prevention'].map(toRow),
      { href: serviceHref(familyService.slug), title: familyService.title, summary: familyService.summary, pending: false },
    ],
  },
];

/* Moments from the daily activity chart, illustrated with the centre's own photographs. */
const featuredMoment = {
  src: '/images/sharing-session', time: '7:00 pm', label: 'Sharing session & group meeting',
  alt: 'Residents and visitors seated together on the floor of the centre’s hall during a sharing session, some applauding', position: '50% 55%',
  note: 'Shown with the consent of those pictured',
};
const moments = [
  { src: '/images/yoga', time: '7:15 am', label: 'Yoga', alt: 'Residents practising a yoga pose together with their hands raised, faces blurred for privacy', position: '50% 32%' },
  { src: '/images/carrom', time: '12:00 pm', label: 'Indoor games', alt: 'Residents sitting around a carrom board, one taking a shot, faces blurred for privacy', position: '45% 60%' },
];

const familyHelp = ['Understand addiction', 'Recognise the signs', 'Approach someone you love', 'Know what to expect from rehabilitation'];

export default function Home() {
  return (
    <>
      {/* Hero: one call to action leads; the other ways to reach the centre and the emergency line stay compact */}
      <section className="hero hero-dark on-dark" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="hero__kicker">
              <span>Nayagarh, Odisha</span>
              <span className="odia" lang="or">{site.centreNameOdia}</span>
            </p>
            <h1 id="hero-title" className="display hero__title">
              Your past does not <em>define</em> your&nbsp;future.
            </h1>
            <p className="hero__sub">
              A drug de-addiction and rehabilitation centre in Nayagarh, offering counselling, a structured daily routine and guidance
              for families. Every plan starts with a conversation.
            </p>
            <div className="actions hero__actions">
              <a href={telHref} className="btn btn--accent">Call {site.contact.phoneDisplay}</a>
              <Link href="/contact#get-help" className="btn btn--ghost-light btn--noarrow">Request a callback</Link>
            </div>
            <dl className="hero__meta">
              <div><dt>Message</dt><dd><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></dd></div>
              <div><dt>Visit</dt><dd><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.lines[0]}, {site.address.locality}</a></dd></div>
            </dl>
            <p className="hero__emergency" role="note">
              <strong>Medical emergency?</strong> Call <a href="tel:112">{site.emergency.number}</a> or go to the nearest hospital.
            </p>
          </div>

          <figure className="hero__media">
            <div className="hero__frame">
              <Image
                src="/images/hall-prayer-1600.webp"
                alt="Residents seated together on the floor of the centre’s hall for morning prayer, photographed from behind"
                fill
                preload
                sizes="(max-width: 899px) 92vw, 540px"
                style={{ objectFit: 'cover', objectPosition: '55% 60%' }}
              />
            </div>
            <figcaption className="cap">Morning prayer at the centre. Faces are not shown, to protect everyone’s privacy.</figcaption>
          </figure>
        </div>
      </section>

      {/* Statement */}
      <section className="statement" aria-labelledby="statement-title">
        <div className="wrap statement__grid">
          <Reveal>
            <h2 id="statement-title" className="statement__quote">
              <span>Behind every addiction is a human being.</span>
              <span>Behind every recovery is a story worth believing in.</span>
            </h2>
            <div className="statement__body">
              <p>
                We do not see a diagnosis, a habit or a mistake. We see someone’s son, daughter, parent, partner or friend, who has been
                carrying more than most people know.
              </p>
              <p>Addiction is a health condition. It is not a moral failure, and shame has never helped anyone get better.</p>
            </div>
            <p className="statement__hl">What helps is dignity, honest guidance, patience, and people who stay.</p>
          </Reveal>
          <Reveal delay={120} className="statement__media">
            <Photo
              src="/images/gathering-anniversary"
              alt="Residents and visitors gathered in the centre’s hall for a recovery anniversary, with balloons and the 12 Steps board on the wall; faces blurred for privacy"
              sizes="(max-width: 899px) 92vw, 440px"
              position="50% 55%"
            />
            <p className="cap">A Narcotics Anonymous recovery anniversary at the centre, November 2026. Faces blurred for privacy.</p>
          </Reveal>
        </div>
      </section>

      {/* Who we are */}
      <section className="whoweare section" aria-labelledby="intro-title">
        <div className="wrap whoweare__grid">
          <Reveal className="whoweare__media">
            <Photo
              src="/images/office-conversation"
              alt="A visitor talking with a member of the team across the desk in the centre’s office; faces blurred for privacy"
              sizes="(max-width: 899px) 92vw, 600px"
              position="30% 55%"
            />
            <p className="cap">The office at the centre, with the activity chart on the wall. Faces blurred for privacy.</p>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow>Who we are</Eyebrow>
            <h2 id="intro-title" className="h2">A place to <em>begin again</em>, with people who understand.</h2>
            <p className="lede">
              12Steps Foundation, known at the centre as <strong>{site.centreName}</strong>, is a drug de-addiction and rehabilitation
              centre in {site.address.locality}, {site.address.region}. We exist because nobody should have to face addiction alone, and
              because families need somewhere honest to turn.
            </p>
            <div className="identity">
              <Image src="/images/emblem.png" alt="" width={52} height={52} className="identity__mark" />
              <p>
                <span className="identity__odia odia" lang="or">{site.centreNameOdia}</span>
                <span className="identity__desc">{site.descriptor} · {site.address.locality}</span>
              </p>
            </div>
            <Link href="/about" className="link-arrow whoweare__link">About the foundation</Link>
          </Reveal>
        </div>
      </section>

      {/* The twelve steps */}
      <section className="approach section on-dark on-dark--deep" aria-labelledby="approach-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Our recovery approach</Eyebrow>
              <h2 id="approach-title" className="h2">Twelve steps. <em>Never a straight line.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                People move forward, pause and sometimes step back, and the pace is theirs. Select a step to read what it means and why
                it can matter.
              </p>
            </Reveal>
          </div>
          <JourneyMap footer={<Link href="/approach" className="btn btn--ghost-light">Read about our approach</Link>} />
        </div>
      </section>

      {/* Services: two lead programmes, then grouped rows */}
      <section className="services section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Programs &amp; services</Eyebrow>
              <h2 id="services-title" className="h2">Support for the <em>whole</em> person.</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Recovery usually draws on several kinds of help at once: medical guidance, counselling, the company of others and a
                steady daily routine.
              </p>
            </Reveal>
          </div>

          <ul className="svc-lead" aria-label="Recovery programmes">
            {primaryServices.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 90}>
                <Link href={serviceHref(s.slug)} className="svc-lead__card">
                  <span className="label svc-lead__kicker">{s.kicker}</span>
                  <span className="svc-lead__title">{s.title}</span>
                  <span className="svc-lead__text">{s.summary}</span>
                  <span className="more">Learn more</span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="svc-groups">
            {serviceGroups.map((g, gi) => (
              <Reveal key={g.label} delay={gi * 90}>
                <h3 className="svc-group__label label">{g.label}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="svc-row">
                        <span className="svc-row__title">{s.title}</span>
                        <span className="svc-row__text">{s.summary}</span>
                        <span className="svc-row__foot">
                          {s.pending && <span className="tag">To be confirmed</span>}
                          <span className="more">Learn more</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="services__foot">
            <p>
              The services offered, and how they are combined, are confirmed by the centre after an individual assessment. Items marked
              “To be confirmed” are awaiting confirmation from the centre.
            </p>
            <Link href="/services" className="link-arrow">All programs &amp; services</Link>
          </div>
        </div>
      </section>

      {/* Life at the centre: the centre's own photographs */}
      <section className="env section on-dark" aria-labelledby="env-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Life at the centre</Eyebrow>
              <h2 id="env-title" className="h2">Ordinary days that <em>rebuild</em> a life.</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">Prayer, yoga, counselling, shared meals, games and group sharing. Recovery is built in the rhythm of a day, together.</p>
            </Reveal>
          </div>

          <div className="gallery">
            <Reveal as="figure" className="gallery__item gallery__item--feature">
              <Photo src={featuredMoment.src} alt={featuredMoment.alt} sizes="(max-width: 899px) 92vw, 680px" position={featuredMoment.position} />
              <figcaption className="gallery__cap">
                <span className="gallery__label"><time>{featuredMoment.time}</time>{featuredMoment.label}</span>
                <span className="gallery__note">{featuredMoment.note}</span>
              </figcaption>
            </Reveal>
            {moments.map((m, i) => (
              <Reveal as="figure" key={m.src} className="gallery__item" delay={(i + 1) * 110}>
                <Photo src={m.src} alt={m.alt} sizes="(max-width: 899px) 46vw, 460px" position={m.position} />
                <figcaption className="gallery__cap">
                  <span className="gallery__label"><time>{m.time}</time>{m.label}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
          <div className="env__foot">
            <p>All photographs are from the centre. Faces are blurred or kept out of frame unless those pictured have given their consent.</p>
            <Link href="/approach#daily-rhythm" className="link-arrow">See the daily routine</Link>
          </div>
        </div>
      </section>

      {/* Families */}
      <section className="families section" aria-labelledby="fam-title">
        <div className="wrap families__grid">
          <Reveal>
            <Eyebrow>For families</Eyebrow>
            <h2 id="fam-title" className="h2 families__title">Worried about someone <em>you love?</em></h2>
            <p className="lede">
              Many people who contact us are parents, spouses, siblings or children, frightened and unsure what to do. We can help you:
            </p>
            <ul className="families__help">
              {familyHelp.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="actions">
              <Link href="/contact#get-help" className="btn btn--primary">Speak with our team</Link>
              <Link href="/for-families" className="btn btn--ghost btn--noarrow">Guidance for families</Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="families__card">
            <h3 className="h3">Common signs families notice</h3>
            <ul className="signs">{familySigns.slice(0, 5).map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="families__fine">No single sign proves addiction. If several sound familiar, a conversation is a good next step.</p>
            <Link href="/for-families/signs-someone-needs-help" className="link-arrow families__more">Read the full guide to the signs</Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-sec section" aria-labelledby="faq-title">
        <div className="wrap faq-sec__grid">
          <div className="faq-sec__head">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-title" className="h2">Things people often <em>ask us.</em></h2>
            <p className="lede">General information only. It does not replace advice from a medical professional.</p>
            <EmergencyNotice compact />
          </div>
          <Faq />
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
