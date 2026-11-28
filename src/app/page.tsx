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
  ['Compassionate, non-judgmental care', 'Addiction is a health condition, not a character flaw. Everyone who reaches out is met with respect.'],
  ['Recovery centred on the individual', 'No two people arrive with the same story, so no two recovery plans should look the same.'],
  ['Professional guidance', 'Treatment decisions belong with qualified professionals after proper assessment, not with guesswork.'],
  ['A supportive community', 'People recover better alongside others who understand. Shared routines and sharing sessions matter.'],
  ['Families included', 'Addiction touches everyone close to it. Families deserve information, guidance and care too.'],
  ['Support that lasts', 'Recovery does not end at discharge. Long-term support is part of the plan from the beginning.'],
];

/* Services: one entry per real page (no duplicate rows). The two substance-specific programmes lead;
   the ways support is given follow. `evidence: 'to-confirm'` is shown honestly as pending confirmation. */
const primaryServices = services.filter((s) => ['alcohol-addiction-treatment', 'drug-addiction-treatment'].includes(s.slug));
const supportServices = [
  ...services.filter((s) => !primaryServices.includes(s)).map((s) => ({ href: serviceHref(s.slug), kicker: s.kicker, title: s.title, summary: s.summary, pending: s.evidence === 'to-confirm' })),
  { href: '/for-families', kicker: 'Families', title: 'Family Counselling', summary: 'Addiction touches everyone close to it. Families deserve information, guidance and care too.', pending: false },
];

/* Moments from the daily activity chart, illustrated with the centre's own photographs. */
const moments = [
  { src: '/images/yoga', time: '7:15 am', label: 'Yoga', alt: 'Residents practising a yoga pose together, faces blurred for privacy', position: '50% 30%' },
  { src: '/images/carrom', time: '12:00 pm', label: 'Indoor games', alt: 'Residents playing carrom together, faces blurred for privacy', position: '45% 60%' },
  { src: '/images/sharing-session', time: '7:00 pm', label: 'Sharing session & group meeting', alt: 'Residents and visitors seated together in the centre’s hall during a sharing session, some applauding', position: '50% 55%', note: 'Shown with the consent of those pictured' },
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

export default function Home() {
  return (
    <>
      {/* A. HERO */}
      <section className="hero hero-dark on-dark" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="hero__kicker">
              <span>Nayagarh, Odisha</span>
              <span className="odia" lang="or">{site.centreNameOdia}</span>
            </p>
            <h1 id="hero-title" className="display hero__title">
              Your past does not <em>define</em> your future.
            </h1>
            <p className="hero__sub">
              Recovery is possible. With compassionate care, professional guidance and the right support, a healthier tomorrow can begin
              with one step.
            </p>
            <div className="actions">
              <Link href="/contact#get-help" className="btn btn--accent">Start Your Recovery</Link>
              <a href={telHref} className="btn btn--ghost-light btn--noarrow">Talk to Someone</a>
            </div>
            <ul className="hero__meta" aria-label="Contact details">
              <li><span>Call</span><a href={telHref}>{site.contact.phoneDisplay}</a></li>
              <li><span>Message</span><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><span>Visit</span><a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.lines[0]}, {site.address.locality}</a></li>
            </ul>
          </div>

          <figure className="hero__media">
            <div className="hero__arch">
              <Image
                src="/images/hall-prayer-1600.webp"
                alt="Residents seated together for morning prayer at the centre, photographed from behind to protect their privacy"
                fill
                preload
                sizes="(max-width: 900px) 90vw, 460px"
                style={{ objectFit: 'cover', objectPosition: '50% 62%' }}
              />
            </div>
            <figcaption className="hero__cap">Morning prayer at our centre. Faces are not shown, to protect everyone’s privacy.</figcaption>
          </figure>
        </div>
      </section>

      {/* B. EMOTIONAL STATEMENT */}
      <section className="statement section section--tight-bottom" aria-labelledby="statement-title">
        <div className="wrap statement__grid">
          <Reveal>
            <h2 id="statement-title" className="statement__quote">
              <span>Behind every addiction is a human being.</span>
              <span>Behind every recovery is a story worth believing in.</span>
            </h2>
          </Reveal>
          <Reveal delay={150} className="statement__side">
            <p>
              We do not see a diagnosis, a habit or a mistake. We see someone’s son, daughter, parent, partner or friend, who has been
              carrying more than most people know.
            </p>
            <p>
              Addiction is a health condition. It is not a moral failure, and shame has never helped anyone get better. What helps is
              dignity, honest guidance, patience, and people who stay.
            </p>
          </Reveal>
        </div>
      </section>

      {/* D. INTRODUCTION */}
      <section className="intro section section--tight-top" aria-labelledby="intro-title">
        <div className="wrap intro__grid">
          <Reveal className="intro__media">
            <Photo
              src="/images/gathering-anniversary"
              alt="Residents and visitors gathered in the centre's hall for a recovery anniversary, with balloons and the daily activity chart on the wall; faces blurred for privacy"
              sizes="(max-width: 900px) 92vw, 520px"
              position="50% 55%"
            />
            <p className="intro__cap">A Narcotics Anonymous recovery anniversary at our centre, November 2026. Faces blurred for privacy.</p>
          </Reveal>
          <Reveal delay={120} className="intro__copy">
            <Eyebrow>Who we are</Eyebrow>
            <h2 id="intro-title" className="h2">A place to <em>begin again</em>, with people who understand.</h2>
            <p className="lede">
              12Steps Foundation, known at our centre as <strong>{site.centreName}</strong>, is a drug de-addiction and rehabilitation
              centre in {site.address.locality}, {site.address.region}. We exist because nobody should have to face addiction alone, and
              because families need somewhere honest to turn.
            </p>
            <ul className="commit">
              <li><span aria-hidden="true">i</span><div><strong>Commitment to recovery</strong><p>Recovery is a long road. We aim to walk the first steps of it with you, patiently and without judgement.</p></div></li>
              <li><span aria-hidden="true">ii</span><div><strong>Commitment to individuals and families</strong><p>The person seeking help matters, and so do the people who love them.</p></div></li>
              <li><span aria-hidden="true">iii</span><div><strong>Belief in long-term rehabilitation</strong><p>Lasting change takes time, structure and support that continues after the first weeks.</p></div></li>
            </ul>
            <div className="actions"><Link href="/about" className="btn btn--primary">About the foundation</Link></div>
          </Reveal>
        </div>
      </section>

      {/* E. APPROACH */}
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
          <JourneyMap />
          <div className="approach__foot">
            <Link href="/approach" className="btn btn--ghost-light">Read about our approach</Link>
          </div>
        </div>
      </section>

      {/* F. SERVICES */}
      <section className="services section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Programs &amp; services</Eyebrow>
              <h2 id="services-title" className="h2">Support for the <em>whole</em> person.</h2>
            </Reveal>
            <Reveal delay={120}><p className="lede">Recovery draws on medical guidance, counselling, community and daily structure. Explore each area below.</p></Reveal>
          </div>

          <ul className="svc-primary">
            {primaryServices.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 80}>
                <Link href={serviceHref(s.slug)} className="svc-card svc-card--lead">
                  <span className="svc-card__kicker">{s.kicker}</span>
                  <span className="svc-card__title">{s.title}</span>
                  <span className="svc-card__text">{s.summary}</span>
                  <span className="svc-card__more" aria-hidden="true">Learn more</span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <ul className="svc-grid">
            {supportServices.map((s, i) => (
              <Reveal as="li" key={s.href} delay={(i % 3) * 70}>
                <Link href={s.href} className="svc-card">
                  <span className="svc-card__kicker">{s.kicker}</span>
                  <span className="svc-card__title">{s.title}</span>
                  <span className="svc-card__text">{s.summary}</span>
                  {s.pending && <span className="svc-card__status"><span className="tag">To be confirmed</span></span>}
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="services__foot">
            <p>
              The services offered and how they are combined are confirmed by the centre after an individual assessment. Items marked
              “To be confirmed” are awaiting confirmation from the centre.
            </p>
            <Link href="/services" className="link-arrow">All programs &amp; services</Link>
          </div>
        </div>
      </section>

      {/* G. VALUES */}
      <section className="values section" aria-labelledby="values-title">
        <div className="wrap values__grid">
          <Reveal className="values__head">
            <Eyebrow>Why 12Steps Foundation</Eyebrow>
            <h2 id="values-title" className="h2">What we believe a good recovery <em>needs.</em></h2>
          </Reveal>
          <ol className="values__list">
            {values.map(([t, d], i) => (
              <Reveal as="li" key={t} className="value" delay={(i % 2) * 80}>
                <span className="value__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* H. ENVIRONMENT */}
      <section className="env section" aria-labelledby="env-title">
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

          <ul className="moments">
            {moments.map((m, i) => (
              <Reveal as="li" key={m.src} delay={i * 90} className="moment">
                <Photo src={m.src} alt={m.alt} sizes="(max-width: 700px) 92vw, (max-width: 1240px) 32vw, 380px" position={m.position} />
                <p className="moment__label"><time>{m.time}</time>{m.label}</p>
                {m.note && <p className="moment__note">{m.note}</p>}
              </Reveal>
            ))}
          </ul>
          <p className="photo-note">
            All photographs are from the centre. Faces are blurred or kept out of frame unless those pictured have given their consent.
          </p>

          <Reveal className="day">
            <div className="day__intro">
              <h3 className="h3">A day at the centre</h3>
              <p>The activity chart displayed at our centre. Timings may change and are confirmed by the team.</p>
            </div>
            <div className="day__parts">
              {dayParts.map((p) => (
                <div key={p.name} className="day__part">
                  <h4>{p.name}</h4>
                  <ul className="day__list">
                    {p.items.map((s) => (
                      <li key={s.time + s.label}><time>{s.time}</time><span>{s.label}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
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
              <li>Understand addiction</li>
              <li>Recognise the signs</li>
              <li>Approach someone you love</li>
              <li>Know what to expect from rehabilitation</li>
            </ul>
            <div className="actions">
              <Link href="/for-families" className="btn btn--primary">Speak With Our Team</Link>
              <Link href="/resources" className="btn btn--ghost btn--noarrow">Read the family guides</Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="families__card">
            <h3 className="h3">Common signs families notice</h3>
            <ul className="signs">{familySigns.slice(0, 5).map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="families__fine">No single sign proves addiction. If several sound familiar, a conversation is a good next step.</p>
          </Reveal>
        </div>
      </section>

      {/* J. STORIES */}
      <section className="stories section section--compact" aria-labelledby="stories-title">
        <div className="wrap stories__grid">
          <Reveal className="stories__copy">
            <Eyebrow>Recovery stories</Eyebrow>
            <h2 id="stories-title" className="h2">Stories will be told here, <em>only when they are ready.</em></h2>
            <p className="lede">
              We will share recovery stories only with the clear, informed permission of the people who lived them, and always in a way
              that protects their identity if they wish. We would rather show nothing than show something untrue.
            </p>
          </Reveal>
          <Reveal delay={120} className="stories__card">
            <p className="stories__card-title">Your story, on your terms</p>
            <p>If you are in recovery and would like to share your story, in your own words and entirely on your terms, we would be glad to hear from you.</p>
            <Link href="/recovery-stories" className="link-arrow">How we share stories</Link>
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
