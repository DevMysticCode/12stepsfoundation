import Image from 'next/image';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, ClosingCta, EmergencyPanel, Eyebrow, Photo } from '@/components/ui';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import { AVAILABILITY_NOTE, serviceArea, serviceCategories, services } from '@/content/services';
import { site, telHref, whatsappHref } from '@/config/site';
import './services.css';

export const metadata = pageMeta({
  title: 'Programs & Services: Addiction Recovery in Odisha',
  description:
    'Alcohol and drug addiction recovery, medical support, counselling, relapse prevention, mental health support, rehabilitation, aftercare and family support, explained clearly.',
  path: '/services',
});

/* ---------------------------------------------------------------------------
   CONTENT RULES FOR THIS PAGE
   Every sentence below restates content already approved elsewhere on the site:
   the service records in content/services.ts, the FAQ in content/general.ts, the
   For Families page and the Our Approach page. Nothing here names staff,
   qualifications, facilities, durations, prices or outcomes. Services marked
   `pending` always carry a visible "To be confirmed" tag.
   MEDICAL SAFETY WORDING (How support begins, section B, the emergency panel):
   restated from the existing service cautions; it still needs review by a
   qualified medical professional before launch.
   --------------------------------------------------------------------------- */

const svc = (slug: string) => services.find((s) => s.slug === slug)!;
const categoryItems = (slugs: string[]) => slugs.map(serviceArea);

/** How support begins. Sources: FAQ (admission, families), service "involves" entries, AVAILABILITY_NOTE. */
const beginSteps = [
  {
    title: 'Reach out',
    text: 'Call, send a WhatsApp message or request a callback. You can enquire for yourself or for someone you love. You do not need medical terms, or a decision.',
  },
  {
    title: 'First conversation',
    text: 'A private, unhurried discussion about what is happening and what support might help. You are not committing to anything by asking.',
  },
  {
    title: 'Individual assessment',
    text: 'Substance use, physical and mental health, risks and personal circumstances are considered before any plan is suggested. Whether medical supervision is needed is decided by a qualified doctor.',
  },
  {
    title: 'Understanding the next steps',
    text: 'The team explains which support may be suitable, what it recommends and why, and what is available. Nothing is decided on the website.',
  },
] as const;

/** Medical and therapeutic support: one question each part answers. Sources: each service's intro, involves and guidance. */
const medicalParts = [
  {
    slug: 'detoxification-medical-support',
    purpose: 'Medical assessment',
    question: 'Is it safe to stop?',
    text: [
      'For some substances, particularly alcohol and sedatives, withdrawal itself can be dangerous. Whether medical supervision is needed is a decision for a qualified doctor after assessment, never guessed at.',
      'Detox is not a cure. It addresses physical dependence, not the reasons a person began using.',
    ],
    points: [
      'Never advise someone to stop alcohol or sedatives abruptly on their own.',
      'Keep a note of what is used, how much, and for how long.',
    ],
    status: 'What medical support is available, and who provides it, is confirmed during your enquiry.',
  },
  {
    slug: 'counselling-therapy',
    purpose: 'Therapeutic support',
    question: 'Why did this happen, and how do I cope?',
    text: [
      'Most people who struggle with addiction have carried something heavy for a long time: stress, grief, shame, trauma, loneliness. Counselling gives that a place to be spoken, safely.',
      'Group sharing adds the experience of being understood by people who know what it was like.',
    ],
    points: [
      'Individual counselling, at a pace that suits the person.',
      'Group sharing sessions, where confidentiality is expected of everyone.',
    ],
    status: 'Counselling and sharing sessions appear on the daily activity chart displayed at the centre.',
  },
  {
    slug: 'mental-health-dual-diagnosis',
    purpose: 'Mental-health considerations',
    question: 'Is something else going on too?',
    text: [
      'Many people with addiction also live with anxiety, depression or trauma. Sometimes substances began as a way to cope; sometimes they made things worse. Often both are true.',
      'This is called a dual diagnosis. It needs care that considers mind and substance use together.',
    ],
    points: [
      'Ask which mental health professionals are involved, and what their qualifications are.',
    ],
    status: 'Which mental-health support is available is confirmed by the centre.',
  },
];

/** What an individual assessment considers. Sources: detox, counselling and mental-health records; Our Approach. */
const assessmentThemes = [
  {
    title: 'Physical health and safety',
    text: 'Which substances, how much and for how long. General health, current medicines and any previous withdrawal. These shape whether medical guidance is needed before stopping.',
  },
  {
    title: 'Emotional and psychological wellbeing',
    text: 'Stress, grief, trauma, anxiety or low mood often sit alongside substance use. Looking at them together, rather than separately, matters.',
  },
  {
    title: 'Family and everyday circumstances',
    text: 'Home, relationships, work and who is around to help. Some people need time away from familiar surroundings; some need their family involved from the start.',
  },
] as const;

/** Continuing recovery. Sources: relapse-prevention and rehabilitation records. */
const continuing = [
  {
    title: 'Building healthier routines',
    text: 'Regular sleep, meals, movement and rest. Stable days are protective, and a shared daily rhythm helps rebuild them.',
    from: ['rehabilitation-aftercare'],
  },
  {
    title: 'Recognising personal challenges',
    text: 'People, places, feelings and times of day that raise risk. Named honestly, they become easier to manage.',
    from: ['relapse-prevention'],
  },
  {
    title: 'Developing everyday skills',
    text: 'Daily responsibilities, communication, and managing money and time, so that ordinary life feels manageable again.',
    from: ['rehabilitation-aftercare'],
  },
  {
    title: 'Preparing for life beyond structured support',
    text: 'A realistic plan for returning to family, work or study, including what to do and who to call if cravings become strong.',
    from: ['relapse-prevention', 'rehabilitation-aftercare'],
  },
  {
    title: 'Understanding the value of continuing support',
    text: 'The first months at home are often the hardest. Recovery tends to be stronger when support continues, and reaching out early after a setback matters.',
    from: ['relapse-prevention', 'rehabilitation-aftercare'],
  },
] as const;

const shortName: Record<string, string> = {
  'relapse-prevention': 'Relapse Prevention',
  'rehabilitation-aftercare': 'Rehabilitation & Aftercare',
};

/** Why family guidance may matter. Sources: For Families page and homepage family section. */
const familyReasons = [
  'Understand addiction as a health condition, not a choice to hurt you',
  'Recognise the signs, and know when to ask for guidance',
  'Approach someone you love calmly, without blame',
  'Know what to expect if rehabilitation is recommended',
  'Look after your own wellbeing too',
];

/** Questions about services. Answers restate the approved FAQ, service guidance and AVAILABILITY_NOTE. */
const serviceFaqs = [
  {
    q: 'How do I make an enquiry?',
    a: `Call ${site.contact.phoneDisplay}, send a WhatsApp message, or request a callback from the contact page. A member of the team will listen and explain the next steps. Please do not share medical details in the online form; sensitive details are best discussed by phone.`,
  },
  {
    q: 'Is an individual assessment needed?',
    a: 'Yes. Which services and programmes are available, and how they are combined, is confirmed by the centre after an individual assessment. The exact admission steps, documents and any medical assessment are confirmed directly by the centre. Nothing is decided on the website.',
  },
  {
    q: 'How is it decided which services are suitable?',
    a: 'Plans depend on an assessment of each person: the substance, how much and for how long it has been used, physical and mental health, risks and personal circumstances. What is right for one person may not be right for another, so the centre will explain what it recommends and why.',
  },
  {
    q: 'Can a family member make the enquiry?',
    a: 'Yes. You do not have to wait for the person to be ready before you ask for guidance. Families can call or message the team to talk through what is happening, learn how to approach a loved one, and understand what rehabilitation involves.',
  },
  {
    q: 'What medical guidance might be needed?',
    a: 'Not everyone needs medical supervision, but for some people it is essential. Stopping alcohol, sedatives and certain other substances suddenly can be dangerous, so whether supervision is needed is a decision for a qualified doctor after assessment. If you have them, bring a list of current medicines and relevant medical history to the conversation.',
  },
  {
    q: 'How do I know whether a service is available?',
    a: 'Ask the team. Availability is confirmed during your enquiry, and some services on this page are marked “To be confirmed” because the centre has not yet confirmed the details. An enquiry does not guarantee admission, a particular treatment or the availability of every service.',
  },
  {
    q: 'What might continuing support involve?',
    a: 'Recovery continues after leaving. Ongoing support might include follow-up contact, relapse-prevention planning, family involvement and connection to a supportive community. Ask the team what follow-up is offered. The first months at home are often the most important.',
  },
];

function PendingTag({ dark = false }: { dark?: boolean }) {
  return <span className={`tag${dark ? ' tag--dark' : ''}`}>To be confirmed</span>;
}


const pad = (n: number) => String(n).padStart(2, '0');

export default function Services() {
  const alcohol = svc('alcohol-addiction-treatment');
  const drug = svc('drug-addiction-treatment');
  const [catA, catB, catC, catD] = serviceCategories;

  return (
    <>
      <Breadcrumbs trail={[{ name: 'Programs & Services', path: '/services' }]} />

      {/* Hero */}
      <section className="sv-hero" aria-labelledby="sv-hero-title">
        <div className="wrap sv-hero__grid">
          <div>
            <Eyebrow>Programs &amp; services</Eyebrow>
            <h1 id="sv-hero-title" className="display sv-hero__title">
              Support that looks at the <em>whole person.</em>
            </h1>
            <p className="lede sv-hero__lede">
              Eight areas of support, from alcohol and drug recovery to counselling, aftercare and guidance for families. Each begins in
              the same way: by listening, and by understanding the person rather than applying a fixed plan.
            </p>
            <div className="actions">
              <a href={telHref} className="btn btn--primary">Call {site.contact.phoneDisplay}</a>
              <a href="#services" className="btn btn--ghost btn--down">See all eight areas</a>
            </div>
            <p className="sv-assure" role="note">
              <strong>Every plan begins with an individual assessment.</strong> {AVAILABILITY_NOTE}
            </p>
          </div>

          <figure className="sv-hero__media">
            <div className="sv-hero__frame">
              <Image
                src="/images/hall-prayer-1600.webp"
                alt="Residents seated together on the floor of the centre’s hall for morning prayer, photographed from behind"
                fill
                preload
                sizes="(max-width: 899px) calc(100vw - 2.5rem), 560px"
                style={{ objectFit: 'cover', objectPosition: '50% 60%' }}
              />
            </div>
            <figcaption className="cap">Morning prayer in the centre’s hall, Nayagarh. Photographed from behind to protect privacy.</figcaption>
          </figure>
        </div>
      </section>

      {/* How support begins */}
      <section className="sv-begin section on-dark on-dark--deep" aria-labelledby="begin-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>How support begins</Eyebrow>
              <h2 id="begin-title" className="h2">From a first call to <em>understanding your options.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Many people hesitate because they are not sure what happens after they get in touch. This is how the beginning usually
                looks.
              </p>
            </Reveal>
          </div>

          <ol className="sv-steps">
            {beginSteps.map((s, i) => (
              <Reveal as="li" key={s.title} className="sv-step" delay={i * 110}>
                <span className="sv-step__marker" aria-hidden="true">{pad(i + 1)}</span>
                <h3 className="sv-step__title">{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="sv-begin__note">
            <p>
              <strong>Please note.</strong> An enquiry does not guarantee admission, a particular treatment or the availability of every
              service on this page. Admission steps, documents and any medical assessment are confirmed directly by the centre.
            </p>
            <p className="sv-begin__urgent">
              If someone is in immediate danger, do not wait for any of these steps. Call <a href="tel:112">{site.emergency.number}</a>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Directory: all eight service areas in four groups */}
      <section id="services" className="sv-dir section" aria-labelledby="dir-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>All service areas</Eyebrow>
              <h2 id="dir-title" className="h2">Eight areas of support, <em>in four groups.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">Choose a service to read what it involves, who it may help and how to ask for guidance.</p>
              <p className="sv-dir__legend">
                <PendingTag /> Details awaiting confirmation from the centre. Availability of every service is confirmed after an
                individual assessment.
              </p>
            </Reveal>
          </div>

          <div className="sv-dir__grid">
            {serviceCategories.map((c, ci) => (
              <Reveal key={c.id} className={`sv-cat sv-cat--${c.id}`} delay={ci % 2 ? 100 : 0}>
                <div className="sv-cat__head">
                  <p className="sv-cat__letter" aria-hidden="true">{c.letter}</p>
                  <h3 className="sv-cat__title">{c.title}</h3>
                  <p className="sv-cat__blurb">{c.blurb}</p>
                  <a href={`#${c.anchor}`} className="sv-cat__jump">
                    About this area<span className="sr-only">: {c.title}</span>
                  </a>
                </div>
                <ul className="sv-cat__list">
                  {categoryItems(c.slugs).map((s) => (
                    <li key={s.slug}>
                      <Link href={s.href} className="sv-item">
                        <span className="sv-item__n" aria-hidden="true">{s.n}</span>
                        <span className="sv-item__body">
                          <span className="sv-item__kicker">{s.kicker}</span>
                          <span className="sv-item__title">{s.title}</span>
                          <span className="sv-item__text">{s.summary}</span>
                          <span className="sv-item__foot">
                            {s.pending && <PendingTag dark={c.id === 'addiction'} />}
                            <span className="sv-item__more">Learn more</span>
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* A. Addiction recovery support */}
      <section id={catA.anchor} className="sv-addict section" aria-labelledby="addict-title">
        <div className="wrap sv-addict__grid">
          <Reveal className="sv-addict__media">
            <Photo
              src="/images/gathering-circle"
              alt="Residents and visitors seated together in the centre’s hall, with the 12 Steps board and balloons on the wall; faces blurred for privacy"
              sizes="(max-width: 899px) calc(100vw - 2.5rem), 520px"
              position="50% 20%"
            />
            <blockquote className="sv-addict__quote">
              <p>{drug.pullQuote}</p>
            </blockquote>
            <p className="cap">The centre’s hall, with the 12 Steps board on the wall. Faces blurred for privacy.</p>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>{catA.letter} · {catA.title}</Eyebrow>
              <h2 id="addict-title" className="h2">Alcohol and drugs affect each person differently. <em>Support should too.</em></h2>
              <p className="sv-addict__lead">
                Dependence on alcohol or drugs is a health condition, not a lack of willpower. It is treatable, though it often takes time,
                patience and more than one attempt.
              </p>
              <p className="sv-addict__body">
                Different substances carry different risks and need different medical responses. How much and for how long someone has
                been using, their physical and mental health and their circumstances all shape what support may help. That is why every
                person is assessed individually before any plan is made.
              </p>
            </Reveal>

            <div className="sv-pair">
              {[alcohol, drug].map((s, i) => (
                <Reveal as="article" key={s.slug} className="sv-pair__item" delay={i * 100}>
                  <p className="sv-pair__kicker"><span>{catA.letter}{i + 1}</span>{s.kicker}</p>
                  <h3 className="sv-pair__title">{s.title}</h3>
                  <p className="sv-pair__summary">{s.summary}</p>
                  <p className="sv-pair__label">Often relevant for</p>
                  <ul className="sv-pair__who">
                    {s.who.slice(0, 2).map((w) => <li key={w}>{w}</li>)}
                  </ul>
                  <Link href={serviceArea(s.slug).href} className="link-arrow">
                    Learn more<span className="sr-only"> about {s.title}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* B. Medical and therapeutic support */}
      <section id={catB.anchor} className="sv-med section" aria-labelledby="med-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>{catB.letter} · {catB.title}</Eyebrow>
              <h2 id="med-title" className="h2">Three kinds of help, <em>three different purposes.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Medical assessment, counselling and mental-health support answer different questions. Knowing the difference helps you ask
                the right ones when you speak with the team.
              </p>
            </Reveal>
          </div>

          <div className="sv-med__board">
            {medicalParts.map((p, i) => {
              const area = serviceArea(p.slug);
              return (
                <Reveal as="article" key={p.slug} className="sv-med__part" delay={i * 110}>
                  <p className="sv-med__purpose"><span>{catB.letter}{i + 1}</span>{p.purpose}</p>
                  <h3 className="sv-med__q">{p.question}</h3>
                  <p className="sv-med__svc">{area.title}</p>
                  {p.text.map((t) => <p key={t} className="sv-med__text">{t}</p>)}
                  <ul className="sv-med__points">
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <div className="sv-med__foot">
                    <p className="sv-med__status">
                      {area.pending ? <PendingTag /> : <span className="sv-med__seen">At our centre</span>}
                      <span>{p.status}</span>
                    </p>
                    <Link href={area.href} className="link-arrow">
                      Learn more<span className="sr-only"> about {area.title}</span>
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="sv-med__honesty">
            <p className="label">About medical and professional details</p>
            <p>
              Medical supervision, mental-health support and the qualifications of the people who provide them will be described here once
              the centre has confirmed them. Until then, please ask the team directly who provides this support and how it is arranged.
            </p>
            <a href="#emergency" className="link-arrow">Signs that need emergency care</a>
          </Reveal>
        </div>
      </section>

      {/* Why an individual assessment matters */}
      <section className="sv-same" aria-labelledby="same-title">
        <div className="sv-same__grid">
          <Reveal className="sv-same__media">
            <Photo
              src="/images/yoga"
              alt="Residents practising a yoga pose together with their hands raised, faces blurred for privacy"
              sizes="(max-width: 899px) 100vw, 50vw"
              position="50% 40%"
            />
            <p className="sv-same__cap">Morning yoga at the centre. Faces blurred for privacy.</p>
          </Reveal>
          <div className="sv-same__copy">
            <Reveal>
              <Eyebrow>Why an individual assessment matters</Eyebrow>
              <h2 id="same-title" className="h2">No two people need <em>the same plan.</em></h2>
              <p className="sv-same__lead">
                No two people arrive with the same story. An individual assessment is how the team begins to understand the whole picture,
                before anything is suggested.
              </p>
            </Reveal>
            <ol className="sv-themes">
              {assessmentThemes.map((t, i) => (
                <Reveal as="li" key={t.title} className="sv-theme" delay={i * 90}>
                  <h3 className="sv-theme__title">{t.title}</h3>
                  <p>{t.text}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal>
              <p className="sv-same__note">
                These are areas an assessment considers, not fixed treatment packages. What is suggested depends on the person, and the
                centre’s team will explain it.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C. Continuing recovery */}
      <section id={catC.anchor} className="sv-cont section on-dark on-dark--deep" aria-labelledby="cont-title">
        <div className="wrap sv-cont__grid">
          <div className="sv-cont__head">
            <Reveal>
              <Eyebrow>{catC.letter} · {catC.title}</Eyebrow>
              <h2 id="cont-title" className="h2">Recovery is built in <em>ordinary days.</em></h2>
              <p className="sv-cont__lead">
                Stopping is a beginning. What follows is the slower work of rebuilding routine, understanding personal risks and preparing
                for life at home, with support that continues.
              </p>
            </Reveal>
            <ul className="sv-cont__links">
              {categoryItems(catC.slugs).map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className="sv-cont__link">
                    <span className="sv-cont__link-n" aria-hidden="true">{s.n}</span>
                    <span className="sv-cont__link-title">{s.title}</span>
                    <span className="sv-cont__link-text">{s.summary}</span>
                    <span className="sv-cont__link-foot">
                      {s.pending && <PendingTag dark />}
                      <span className="sv-item__more">Learn more</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ul className="sv-route">
              {continuing.map((c, i) => (
                <Reveal as="li" key={c.title} className="sv-route__step" delay={i * 80}>
                  <p className="sv-route__from">{c.from.map((f) => shortName[f]).join(' · ')}</p>
                  <h3 className="sv-route__title">{c.title}</h3>
                  <p className="sv-route__text">{c.text}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="sv-cont__nonlinear">
              <p className="label">Not a fixed sequence</p>
              <p>
                Recovery rarely follows a straight line, and these themes overlap. Setbacks are common and do not mean failure. A setback is
                information about what support is needed next. Ask the team what follow-up is offered after leaving.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* D. Family support */}
      <section id={catD.anchor} className="sv-fam section" aria-labelledby="fam-title">
        <div className="wrap sv-fam__grid">
          <Reveal className="sv-fam__media">
            <Photo
              src="/images/office-conversation"
              alt="A visitor talking with a member of the team across the desk in the centre’s office; faces blurred for privacy"
              sizes="(max-width: 899px) calc(100vw - 2.5rem), 500px"
              position="30% 55%"
            />
            <p className="cap">The office at the centre. Faces blurred for privacy.</p>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>{catD.letter} · {catD.title}</Eyebrow>
              <h2 id="fam-title" className="h2">Here for someone you love? <em>This is for you too.</em></h2>
              <p className="sv-fam__lead">
                Addiction touches everyone close to it. You do not have to wait for the person to be ready before you ask for guidance.
              </p>
              <p className="sv-fam__body">Families often find that guidance helps them to:</p>
            </Reveal>
            <Reveal as="ul" className="checks sv-fam__list" delay={80}>
              {familyReasons.map((r) => <li key={r}>{r}</li>)}
            </Reveal>
            <Reveal className="sv-fam__actions" delay={120}>
              <Link href="/for-families" className="btn btn--primary">Guidance for families</Link>
              <a href={telHref} className="btn btn--ghost btn--noarrow">Call {site.contact.phoneDisplay}</a>
              <p className="sv-fam__fine">
                Prefer to write?{' '}
                <a href={whatsappHref('Hello, I am a family member and would like guidance about someone I love.')} target="_blank" rel="noopener noreferrer">
                  Message us on WhatsApp
                </a>{' '}
                or <Link href="/contact#get-help">request a callback</Link>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="sv-faq faq-sec section" aria-labelledby="faq-title">
        <div className="wrap faq-sec__grid">
          <div className="faq-sec__head">
            <Eyebrow>Questions about services</Eyebrow>
            <h2 id="faq-title" className="h2">Before you <em>get in touch.</em></h2>
            <p className="lede">If your question is not answered here, ask the team directly.</p>
            <a href={telHref} className="link-arrow">Call {site.contact.phoneDisplay}</a>
          </div>
          <Faq items={serviceFaqs} />
        </div>
      </section>

      <EmergencyPanel withStoppingNote />

      <ClosingCta />
    </>
  );
}
