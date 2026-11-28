import Image from 'next/image';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import Reveal from '@/components/Reveal';
import JourneyMap from '@/components/JourneyMap';
import Faq from '@/components/Faq';
import { ClosingCta, EmergencyNotice, Eyebrow, Photo } from '@/components/ui';
import { serviceHref, services } from '@/content/services';
import { familySigns, schedule } from '@/content/general';
import { site, telHref, whatsappHref } from '@/config/site';

export const metadata = pageMeta({
  title: 'Addiction Recovery & Rehabilitation in Nayagarh, Odisha',
  description:
    'Compassionate addiction recovery support in Odisha: counselling, rehabilitation, family support and aftercare at 12 Steps Nisha Nibarana Kendra, Nayagarh. Recovery is possible.',
  path: '/',
});

const values = [
  ['Compassionate, non-judgemental care', 'Addiction is a health condition, not a character flaw. Everyone who reaches out is met with respect.'],
  ['Recovery centred on the individual', 'No two people arrive with the same story, so no two recovery plans should look the same.'],
  ['Professional guidance', 'Treatment decisions belong with qualified professionals after proper assessment, not with guesswork.'],
  ['A supportive community', 'People recover better alongside others who understand. Shared routines and sharing sessions matter.'],
  ['Families included', 'Addiction touches everyone close to it. Families deserve information, guidance and care too.'],
  ['Support that lasts', 'Recovery does not end at discharge. Long-term support is part of the plan from the beginning.'],
];

const commitments = [
  ['Commitment to recovery', 'Recovery is a long road. We aim to walk the first steps of it with you, patiently and without judgement.'],
  ['Commitment to individuals and families', 'The person seeking help matters, and so do the people who love them.'],
  ['Belief in long-term rehabilitation', 'Lasting change takes time, structure and support that continues after the first weeks.'],
];

/* Services: one entry per real page (no duplicate rows), eight in all.
   The two substance-specific programmes lead; the ways support is given are grouped beneath them.
   `pending` mirrors `evidence: 'to-confirm'` and is always shown as awaiting confirmation. */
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
      // Same title and summary as the Programs & Services page uses for this entry.
      { href: '/for-families', title: 'Family Counselling', summary: 'Guidance for the people who love someone with an addiction.', pending: false },
    ],
  },
];

/* Moments from the daily activity chart, illustrated with the centre's own photographs. */
const featuredMoment = {
  src: '/images/sharing-session', time: '7:00 pm', label: 'Sharing session & group meeting',
  alt: 'Residents and visitors seated together in the centre’s hall during a sharing session, some applauding', position: '50% 55%',
  note: 'Shown with the consent of those pictured',
};
const moments = [
  { src: '/images/yoga', time: '7:15 am', label: 'Yoga', alt: 'Residents practising a yoga pose together, faces blurred for privacy', position: '50% 32%' },
  { src: '/images/carrom', time: '12:00 pm', label: 'Indoor games', alt: 'Residents playing carrom together, faces blurred for privacy', position: '45% 60%' },
];

/** Groups the activity chart into parts of the day so the full schedule can be scanned at a glance. */
const toMinutes = (t: string) => {
  const [, h, m, ap] = t.match(/(\d+):(\d+)\s*(am|pm)/i) ?? [];
  return ((Number(h) % 12) + (ap?.toLowerCase() === 'pm' ? 12 : 0)) * 60 + Number(m);
};
const dayParts = [
  { name: 'Morning', items: schedule.filter((s) => toMinutes(s.time) < 12 * 60) },
  { name: 'Afternoon', items: schedule.filter((s) => toMinutes(s.time) >= 12 * 60 && toMinutes(s.time) < 17 * 60) },
  { name: 'Evening', items: schedule.filter((s) => toMinutes(s.time) >= 17 * 60) },
];

const familyHelp = ['Understand addiction', 'Recognise the signs', 'Approach someone you love', 'Know what to expect from rehabilitation'];

export default function Home() {
  return (
    <>
      {/* A. HERO: editorial split. One primary action; contact details and emergency line kept compact. */}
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
              Recovery is possible. With compassionate care, professional guidance and the right support, a healthier tomorrow can begin
              with one step.
            </p>
            <div className="actions hero__actions">
              <Link href="/contact#get-help" className="btn btn--accent">Start Your Recovery</Link>
              <a href={telHref} className="btn btn--ghost-light btn--noarrow">Talk to Someone</a>
            </div>
            <dl className="hero__meta">
              <div><dt>Call</dt><dd><a href={telHref}>{site.contact.phoneDisplay}</a></dd></div>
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
                alt="Residents seated together for morning prayer at the centre, photographed from behind to protect their privacy"
                fill
                preload
                sizes="(max-width: 899px) 92vw, 540px"
                style={{ objectFit: 'cover', objectPosition: '55% 60%' }}
              />
            </div>
            <figcaption className="hero__cap">Morning prayer at our centre. Faces are not shown, to protect everyone’s privacy.</figcaption>
          </figure>
        </div>
      </section>

      {/* B. EMOTIONAL STATEMENT: large type, two short paragraphs, a highlighted line and a real photograph */}
      <section className="statement" aria-labelledby="statement-title">
        <div className="wrap statement__grid">
          <Reveal className="statement__text">
            <h2 id="statement-title" className="statement__quote">
              <span>Behind every addiction is a human being.</span>
              <span>Behind every recovery is a story worth believing in.</span>
            </h2>
            <div className="statement__body">
              <p>
                We do not see a diagnosis, a habit or a mistake. We see someone’s son, daughter, parent, partner or friend, who has been
                carrying more than most people know.
              </p>
              <p>
                Addiction is a health condition. It is not a moral failure, and shame has never helped anyone get better.
              </p>
            </div>
            <p className="statement__hl">What helps is dignity, honest guidance, patience, and people who stay.</p>
          </Reveal>
          <Reveal delay={120} className="statement__media img-in">
            <Photo
              src="/images/gathering-anniversary"
              alt="Residents and visitors gathered in the centre's hall for a recovery anniversary, with balloons and the daily activity chart on the wall; faces blurred for privacy"
              sizes="(max-width: 899px) 92vw, 440px"
              position="50% 55%"
            />
            <p className="cap">A Narcotics Anonymous recovery anniversary at our centre, November 2026. Faces blurred for privacy.</p>
          </Reveal>
        </div>
      </section>

      {/* C. WHO WE ARE: organisation identity, description, three numbered commitments */}
      <section className="whoweare section" aria-labelledby="intro-title">
        <div className="wrap">
          <div className="whoweare__grid">
            <Reveal className="whoweare__media img-in">
              <Photo
                src="/images/gathering-circle"
                alt="The centre's hall with the 12 Steps board on the wall, residents seated together on the floor; faces blurred for privacy"
                sizes="(max-width: 899px) 92vw, 600px"
                position="50% 18%"
              />
              <p className="cap">Our hall, with the 12 Steps board on the wall. Faces blurred for privacy.</p>
            </Reveal>
            <Reveal delay={120} className="whoweare__copy">
              <Eyebrow>Who we are</Eyebrow>
              <h2 id="intro-title" className="h2">A place to <em>begin again</em>, with people who understand.</h2>
              <p className="lede">
                12Steps Foundation, known at our centre as <strong>{site.centreName}</strong>, is a drug de-addiction and rehabilitation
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

          <ol className="commit" aria-label="Our commitments">
            {commitments.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 90}>
                <span className="commit__n" aria-hidden="true">{['I', 'II', 'III'][i]}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* D. APPROACH: interactive twelve-step pathway */}
      <section className="approach section on-dark on-dark--deep" aria-labelledby="approach-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Our recovery approach</Eyebrow>
              <h2 id="approach-title" className="h2">Twelve steps. <em>Never a straight line.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Recovery is rarely linear. People move forwards, pause, and sometimes step back. Each person’s needs are different, and
                the pace is theirs. Explore the twelve steps below.
              </p>
            </Reveal>
          </div>
          <JourneyMap footer={<Link href="/approach" className="btn btn--ghost-light">Read about our approach</Link>} />
        </div>
      </section>

      {/* E. SERVICES: two lead programmes, then grouped editorial rows (no grid of identical cards) */}
      <section className="services section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Programs &amp; services</Eyebrow>
              <h2 id="services-title" className="h2">Support for the <em>whole</em> person.</h2>
            </Reveal>
            <Reveal delay={120}><p className="lede">Recovery draws on medical guidance, counselling, community and daily structure. Explore each area below.</p></Reveal>
          </div>

          <ul className="svc-lead" aria-label="Recovery programmes">
            {primaryServices.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 90}>
                <Link href={serviceHref(s.slug)} className="svc-lead__card">
                  <span className="svc-lead__top">
                    <span className="label">{s.kicker}</span>
                    <span className="svc-lead__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span className="svc-lead__title">{s.title}</span>
                  <span className="svc-lead__text">{s.summary}</span>
                  <span className="more">Learn more</span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="svc-groups">
            {serviceGroups.map((g, gi) => (
              <Reveal key={g.label} className="svc-group" delay={gi * 90}>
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
              The services offered and how they are combined are confirmed by the centre after an individual assessment. Items marked
              “To be confirmed” are awaiting confirmation from the centre.
            </p>
            <Link href="/services" className="link-arrow">All programs &amp; services</Link>
          </div>
        </div>
      </section>

      {/* F. WHY 12STEPS: six principles in an editorial ruled grid */}
      <section className="values section" aria-labelledby="values-title">
        <div className="wrap">
          <Reveal className="sec-head">
            <Eyebrow>Why 12Steps Foundation</Eyebrow>
            <h2 id="values-title" className="h2 values__title">What we believe a good recovery <em>needs.</em></h2>
          </Reveal>
          <ol className="values__list">
            {values.map(([t, d], i) => (
              <Reveal as="li" key={t} className={`value${i === 0 ? ' value--key' : ''}`} delay={(i % 3) * 80}>
                <span className="value__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* G. ENVIRONMENT: photographic gallery of real, authorised centre photographs */}
      <section className="env section on-dark" aria-labelledby="env-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>The recovery environment</Eyebrow>
              <h2 id="env-title" className="h2">Ordinary days that <em>rebuild</em> a life.</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">Prayer, yoga, counselling, shared meals, games and group sharing. Recovery is built in the rhythm of a day, together.</p>
            </Reveal>
          </div>

          <div className="gallery">
            <Reveal as="figure" className="gallery__item gallery__item--feature img-in">
              <Photo src={featuredMoment.src} alt={featuredMoment.alt} sizes="(max-width: 899px) 92vw, 680px" position={featuredMoment.position} />
              <figcaption className="gallery__cap">
                <span className="gallery__label"><time>{featuredMoment.time}</time>{featuredMoment.label}</span>
                <span className="gallery__note">{featuredMoment.note}</span>
              </figcaption>
            </Reveal>
            {moments.map((m, i) => (
              <Reveal as="figure" key={m.src} className="gallery__item img-in" delay={(i + 1) * 110}>
                <Photo src={m.src} alt={m.alt} sizes="(max-width: 899px) 46vw, 460px" position={m.position} />
                <figcaption className="gallery__cap">
                  <span className="gallery__label"><time>{m.time}</time>{m.label}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
          <p className="gallery__privacy">
            All photographs are from the centre. Faces are blurred or kept out of frame unless those pictured have given their consent.
          </p>
        </div>
      </section>

      {/* H. A DAY AT THE CENTRE: the activity chart, grouped into morning, afternoon and evening */}
      <section className="day section" aria-labelledby="day-title">
        <div className="wrap">
          <div className="sec-head sec-head--split day__head">
            <Reveal>
              <Eyebrow>Daily routine</Eyebrow>
              <h2 id="day-title" className="h2">A day at <em>the centre.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="day__note"><span className="tag">Timings to be confirmed</span>The activity chart displayed at our centre. Timings may change and are confirmed by the team.</p>
            </Reveal>
          </div>
          <div className="day__parts">
            {dayParts.map((p, i) => (
              <Reveal key={p.name} className="day__part" delay={i * 90}>
                <h3 className="day__name">
                  {p.name}
                  <span>{p.items[0].time} – {p.items[p.items.length - 1].time}</span>
                </h3>
                <ul className="day__list day__list--timeline">
                  {p.items.map((s) => (
                    <li key={s.time + s.label}><time>{s.time}</time><span>{s.label}</span></li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* I. FAMILIES */}
      <section className="families section" aria-labelledby="fam-title">
        <div className="wrap families__grid">
          <Reveal className="families__copy">
            <Eyebrow>For families</Eyebrow>
            <h2 id="fam-title" className="h2 families__title">You don’t have to figure this out <em>alone.</em></h2>
            <p className="lede">
              Many people who contact us are parents, spouses, siblings or children, frightened and unsure what to do. We can help you:
            </p>
            <ul className="families__help">
              {familyHelp.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <div className="actions">
              <Link href="/contact#get-help" className="btn btn--primary">Speak With Our Team</Link>
              <Link href="/for-families" className="btn btn--ghost btn--noarrow">Read the family guide</Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="families__card">
            <h3 className="h3">Common signs families notice</h3>
            <ul className="signs">{familySigns.slice(0, 5).map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="families__fine">No single sign proves addiction. If several sound familiar, a conversation is a good next step.</p>
            <Link href="/resources/signs-someone-needs-help" className="link-arrow families__more">Read the full guide to the signs</Link>
          </Reveal>
        </div>
      </section>

      {/* J. STORIES: privacy-first. No testimonials until people choose to share. */}
      <section className="stories section" aria-labelledby="stories-title">
        <div className="wrap stories__grid">
          <Reveal className="stories__head">
            <Eyebrow>Recovery stories</Eyebrow>
            <h2 id="stories-title" className="h2">Stories will be told here, <em>only when they are ready.</em></h2>
          </Reveal>
          <Reveal delay={120} className="stories__body">
            <p className="lede">
              We will share recovery stories only with the clear, informed permission of the people who lived them, and always in a way
              that protects their identity if they wish. We would rather show nothing than show something untrue.
            </p>
            <div className="stories__invite">
              <p className="stories__invite-title">Your story, on your terms</p>
              <p>If you are in recovery and would like to share your story, in your own words and entirely on your terms, we would be glad to hear from you.</p>
              <Link href="/recovery-stories" className="link-arrow">How we share stories</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* K. FAQ */}
      <section className="faq-sec section" aria-labelledby="faq-title">
        <div className="wrap faq-sec__grid">
          <div className="faq-sec__head">
            <Eyebrow>Questions</Eyebrow>
            <h2 id="faq-title" className="h2">Things people often <em>ask us.</em></h2>
            <p className="lede">Clear, careful answers. They are general information and do not replace advice from a medical professional.</p>
            <EmergencyNotice compact />
          </div>
          <Faq />
        </div>
      </section>

      {/* L. CLOSING */}
      <ClosingCta />
    </>
  );
}
