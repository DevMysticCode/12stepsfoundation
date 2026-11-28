import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, ClosingCta, Eyebrow, Photo } from '@/components/ui';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import { AVAILABILITY_NOTE, serviceArea, serviceCategories, services } from '@/content/services';
import { site, telHref, whatsappHref } from '@/config/site';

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
   MEDICAL SAFETY WORDING (How support begins, section B, the emergency section):
   restated from the existing service cautions; it still needs review by a
   qualified medical professional before launch.
   --------------------------------------------------------------------------- */

const svc = (slug: string) => services.find((s) => s.slug === slug)!;
const categoryItems = (slugs: string[]) => slugs.map(serviceArea);

/** 02. How support begins. Sources: FAQ (admission, families), service "involves" entries, AVAILABILITY_NOTE. */
const beginSteps = [
  {
    icon: 'phone',
    title: 'Reach out',
    text: 'Call, send a WhatsApp message or request a callback. You can enquire for yourself or for someone you love. You do not need medical terms, or a decision.',
  },
  {
    icon: 'talk',
    title: 'First conversation',
    text: 'A private, unhurried discussion about what is happening and what support might help. You are not committing to anything by asking.',
  },
  {
    icon: 'assess',
    title: 'Individual assessment',
    text: 'Substance use, physical and mental health, risks and personal circumstances are considered before any plan is suggested. Whether medical supervision is needed is decided by a qualified doctor.',
  },
  {
    icon: 'path',
    title: 'Understanding the next steps',
    text: 'The team explains which support may be suitable, what it recommends and why, and what is available. Nothing is decided on the website.',
  },
] as const;

/** 05. Medical and therapeutic support: one question each part answers. Sources: each service's intro, involves and guidance. */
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

/** 06. What an individual assessment considers. Sources: detox, counselling and mental-health records; Our Approach. */
const assessmentThemes = [
  {
    icon: 'body',
    title: 'Physical health and safety',
    text: 'Which substances, how much and for how long. General health, current medicines and any previous withdrawal. These shape whether medical guidance is needed before stopping.',
  },
  {
    icon: 'mind',
    title: 'Emotional and psychological wellbeing',
    text: 'Stress, grief, trauma, anxiety or low mood often sit alongside substance use. Looking at them together, rather than separately, matters.',
  },
  {
    icon: 'home',
    title: 'Family and everyday circumstances',
    text: 'Home, relationships, work and who is around to help. Some people need time away from familiar surroundings; some need their family involved from the start.',
  },
] as const;

/** 07. Continuing recovery. Sources: relapse-prevention and rehabilitation records. */
const continuing = [
  {
    icon: 'sun',
    title: 'Building healthier routines',
    text: 'Regular sleep, meals, movement and rest. Stable days are protective, and a shared daily rhythm helps rebuild them.',
    from: ['rehabilitation-aftercare'],
  },
  {
    icon: 'eye',
    title: 'Recognising personal challenges',
    text: 'People, places, feelings and times of day that raise risk. Named honestly, they become easier to manage.',
    from: ['relapse-prevention'],
  },
  {
    icon: 'layers',
    title: 'Developing everyday skills',
    text: 'Daily responsibilities, communication, and managing money and time, so that ordinary life feels manageable again.',
    from: ['rehabilitation-aftercare'],
  },
  {
    icon: 'door',
    title: 'Preparing for life beyond structured support',
    text: 'A realistic plan for returning to family, work or study, including what to do and who to call if cravings become strong.',
    from: ['relapse-prevention', 'rehabilitation-aftercare'],
  },
  {
    icon: 'link',
    title: 'Understanding the value of continuing support',
    text: 'The first months at home are often the hardest. Recovery tends to be stronger when support continues, and reaching out early after a setback matters.',
    from: ['relapse-prevention', 'rehabilitation-aftercare'],
  },
] as const;

const shortName: Record<string, string> = {
  'relapse-prevention': 'Relapse Prevention',
  'rehabilitation-aftercare': 'Rehabilitation & Aftercare',
};

/** 08. Why family guidance may matter. Sources: For Families page and homepage family section. */
const familyReasons = [
  'Understand addiction as a health condition, not a choice to hurt you',
  'Recognise the signs, and know when to ask for guidance',
  'Approach someone you love calmly, without blame',
  'Know what to expect if rehabilitation is recommended',
  'Look after your own wellbeing too',
];

/**
 * 09. The wider recovery environment.
 * `centre`: drawn from the activity chart displayed at the centre (timings still to be confirmed).
 * `principle`: a general recovery principle; ask the team how it applies.
 */
const environment = [
  {
    key: 'sharing',
    status: 'centre',
    title: 'Counselling and group sharing',
    text: 'A counselling session each morning and a sharing session and group meeting each evening appear on the centre’s activity chart.',
    photo: {
      src: '/images/sharing-session',
      alt: 'Residents and visitors seated together in the centre’s hall during a sharing session, some applauding',
      caption: 'A sharing session at the centre. Shown with the consent of those pictured.',
      position: '50% 55%',
    },
  },
  {
    key: 'routine',
    status: 'centre',
    title: 'Healthy routines',
    text: 'Yoga, pranayama, prayer, regular meals, indoor games and a set time for lights off shape the day on the centre’s activity chart.',
    photo: {
      src: '/images/carrom',
      alt: 'Residents playing carrom together at the centre, faces blurred for privacy',
      caption: 'Indoor games at the centre. Faces blurred for privacy.',
      position: '50% 55%',
    },
  },
  {
    key: 'guidance',
    status: 'principle',
    title: 'Professional guidance',
    text: 'Treatment decisions belong with qualified professionals after proper assessment, not with guesswork. Ask the team who provides medical and counselling support.',
  },
  {
    key: 'family',
    status: 'principle',
    title: 'Family involvement',
    text: 'Addiction touches everyone close to it. Visits, updates and family sessions are arranged by the centre and may depend on each person’s stage of recovery.',
  },
  {
    key: 'continuing',
    status: 'principle',
    title: 'Continuing support',
    text: 'Recovery continues after leaving. Ongoing support might include follow-up contact, relapse-prevention planning and a supportive community. Ask what follow-up is offered.',
    photo: {
      src: '/images/gathering-anniversary',
      alt: 'Residents and visitors gathered in the centre’s hall for a recovery anniversary, with balloons on the wall; faces blurred for privacy',
      caption: 'A Narcotics Anonymous recovery anniversary at the centre, November 2026. Faces blurred for privacy.',
      position: '50% 40%',
    },
  },
] as const;

/** 10. Questions about services. Answers restate the approved FAQ, service guidance and AVAILABILITY_NOTE. */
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

/* ---------- Small line icons (decorative; always paired with visible text) ---------- */
const iconPaths: Record<string, ReactNode> = {
  phone: <path d="M5 3.5h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 5.5 5.5l1.4-2.3 4.6 1.8V18a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />,
  talk: <><path d="M3.5 5.5h11a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3h-2A1.5 1.5 0 0 1 2 13V7a1.5 1.5 0 0 1 1.5-1.5Z" /><path d="M16 9.5h3a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-1v2.5l-3-2.5h-3.5" /></>,
  assess: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2.75h6V4" /><path d="m8.75 12.5 2.25 2.25 4.25-4.5" /></>,
  path: <><path d="M12 21V3" /><path d="M5 5.5h10.5l2.5 2.5-2.5 2.5H5Z" /><path d="M19 12.5H8.5L6 15l2.5 2.5H19Z" /></>,
  body: <path d="M3 12h4l2-4.5 3.5 9 2-4.5H21" />,
  mind: <><path d="M12 21v-9" /><path d="M12 12C12 7.5 9 4.5 4.5 4.5 4.5 9 7.5 12 12 12Z" /><path d="M12 14.5c0-3.5 2.5-6 6.5-6 0 3.75-2.75 6-6.5 6Z" /></>,
  home: <><path d="m3 11 9-7 9 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5h4v5" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>,
  eye: <><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5Z" /><path d="m3 12.5 9 5 9-5" /><path d="m3 16.5 9 5 9-5" /></>,
  door: <><path d="M3.5 21h17" /><path d="M6 21V3.5h9V21" /><path d="M15 6h3.5v15" /><path d="M12 12.5h.01" /></>,
  link: <><circle cx="9" cy="12" r="5" /><circle cx="15" cy="12" r="5" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
};

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <svg className={`sv-icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {iconPaths[name]}
    </svg>
  );
}

function PendingTag({ dark = false }: { dark?: boolean }) {
  return <span className={`tag${dark ? ' tag--dark' : ''}`}>To be confirmed</span>;
}

export default function Services() {
  const alcohol = svc('alcohol-addiction-treatment');
  const drug = svc('drug-addiction-treatment');
  const [catA, catB, catC, catD] = serviceCategories;

  return (
    <>
      {/* 01. HERO: editorial split with a real centre photograph */}
      <section className="sv-hero" aria-labelledby="sv-hero-title">
        <div className="wrap">
          <Breadcrumbs trail={[{ name: 'Programs & Services', path: '/services' }]} />
          <div className="sv-hero__grid">
            <div className="sv-hero__copy">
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
                <a href="#services" className="btn btn--ghost btn--down">Explore the services</a>
              </div>
              <div className="sv-assure" role="note">
                <Icon name="assess" />
                <p>
                  <strong>Every plan begins with an individual assessment.</strong> {AVAILABILITY_NOTE}
                </p>
              </div>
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

          <nav className="sv-index" aria-label="Service areas on this page">
            <p className="label">Four areas of support</p>
            <ol>
              {serviceCategories.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.anchor}`}>
                    <span className="sv-index__letter" aria-hidden="true">{c.letter}</span>
                    <span className="sv-index__name">{c.title}</span>
                    <span className="sv-index__count">{c.slugs.length} {c.slugs.length === 1 ? 'service' : 'services'}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* 02. HOW SUPPORT BEGINS: four stages, horizontal on desktop and vertical on mobile */}
      <section className="sv-begin section on-dark on-dark--deep" aria-labelledby="begin-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>How support begins</Eyebrow>
              <h2 id="begin-title" className="h2">From a first call to <em>understanding your options.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Many people and families hesitate because they are not sure what happens after they get in touch. This is how the beginning
                usually looks.
              </p>
            </Reveal>
          </div>

          <ol className="sv-steps">
            {beginSteps.map((s, i) => (
              <Reveal as="li" key={s.title} className="sv-step" delay={i * 110}>
                <span className="sv-step__marker"><Icon name={s.icon} /></span>
                <span className="sv-step__n">{String(i + 1).padStart(2, '0')}</span>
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

      {/* 03. SERVICE DIRECTORY: all eight services, organised into four categories */}
      <section id="services" className="sv-dir section" aria-labelledby="dir-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Explore our eight service areas</Eyebrow>
              <h2 id="dir-title" className="h2">Eight areas of support, <em>in four groups.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Choose a service to read what it involves, who it may help and how to seek guidance. Each one has its own page.
              </p>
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

      {/* 04. A · ADDICTION RECOVERY SUPPORT: photograph beside two differentiated programme summaries */}
      <section id="addiction-recovery" className="sv-addict section" aria-labelledby="addict-title">
        <div className="wrap sv-addict__grid">
          <Reveal className="sv-addict__media img-in">
            <Photo
              src="/images/gathering-circle"
              alt="The centre’s hall with the 12 Steps board on the wall, residents seated together on the floor; faces blurred for privacy"
              sizes="(max-width: 899px) calc(100vw - 2.5rem), 520px"
              position="50% 20%"
            />
            <blockquote className="sv-addict__quote">
              <p>{drug.pullQuote}</p>
            </blockquote>
            <p className="cap">Our hall, with the 12 Steps board on the wall. Faces blurred for privacy.</p>
          </Reveal>

          <div className="sv-addict__copy">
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
              {[alcohol, drug].map((s, i) => {
                const area = serviceArea(s.slug);
                return (
                  <Reveal as="article" key={s.slug} className="sv-pair__item" delay={i * 100}>
                    <p className="sv-pair__kicker"><span>{catA.letter}{i + 1}</span>{s.kicker}</p>
                    <h3 className="sv-pair__title">{s.title}</h3>
                    <p className="sv-pair__summary">{s.summary}</p>
                    <p className="sv-pair__label">Often relevant for</p>
                    <ul className="sv-pair__who">
                      {s.who.slice(0, 2).map((w) => <li key={w}>{w}</li>)}
                    </ul>
                    <Link href={area.href} className="link-arrow">
                      Learn more<span className="sr-only"> about {s.title}</span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 05. B · MEDICAL AND THERAPEUTIC SUPPORT: three questions, three purposes */}
      <section id="medical-therapeutic" className="sv-med section" aria-labelledby="med-title">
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

      {/* 06. NOT EVERY RECOVERY JOURNEY IS THE SAME: full-bleed photograph beside three assessment themes */}
      <section className="sv-same" aria-labelledby="same-title">
        <div className="sv-same__grid">
          <Reveal className="sv-same__media img-in">
            <Photo
              src="/images/yoga"
              alt="Residents practising a yoga pose together at the centre, faces blurred for privacy"
              sizes="(max-width: 899px) 100vw, 50vw"
              position="50% 40%"
            />
            <p className="sv-same__cap">Morning yoga at the centre. Faces blurred for privacy.</p>
          </Reveal>
          <div className="sv-same__copy">
            <Reveal>
              <Eyebrow>Why an individual assessment matters</Eyebrow>
              <h2 id="same-title" className="h2">Not every recovery journey is <em>the same.</em></h2>
              <p className="sv-same__lead">
                No two people arrive with the same story, so no two recovery plans should look the same. An individual assessment is how the
                team begins to understand the whole picture, before anything is suggested.
              </p>
            </Reveal>
            <ol className="sv-themes">
              {assessmentThemes.map((t, i) => (
                <Reveal as="li" key={t.title} className="sv-theme" delay={i * 90}>
                  <span className="sv-theme__icon"><Icon name={t.icon} /></span>
                  <div>
                    <h3 className="sv-theme__title">{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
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

      {/* 07. C · CONTINUING RECOVERY: a connected pathway, explicitly not a fixed sequence */}
      <section id="continuing-recovery" className="sv-cont section on-dark on-dark--deep" aria-labelledby="cont-title">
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

          <div className="sv-cont__path">
            <ol className="sv-route">
              {continuing.map((c, i) => (
                <Reveal as="li" key={c.title} className="sv-route__step" delay={i * 80}>
                  <span className="sv-route__marker"><Icon name={c.icon} /></span>
                  <div className="sv-route__body">
                    <p className="sv-route__from">{c.from.map((f) => shortName[f]).join(' · ')}</p>
                    <h3 className="sv-route__title">{c.title}</h3>
                    <p className="sv-route__text">{c.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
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

      {/* 08. D · FAMILY SUPPORT: for visitors who are here for someone else */}
      <section id="family-support" className="sv-fam section" aria-labelledby="fam-title">
        <div className="wrap sv-fam__grid">
          <Reveal className="sv-fam__visual">
            <figure className="sv-rings" aria-hidden="true">
              <div className="sv-rings__draw">
                <span className="sv-rings__ring sv-rings__ring--3"><em>Guidance &amp; support</em></span>
                <span className="sv-rings__ring sv-rings__ring--2"><em>You &amp; your family</em></span>
                <span className="sv-rings__ring sv-rings__ring--1"><em>The person you love</em></span>
              </div>
            </figure>
            <p className="sv-fam__quote">You don’t have to figure this out <em>alone.</em></p>
          </Reveal>

          <div className="sv-fam__copy">
            <Reveal>
              <Eyebrow>{catD.letter} · {catD.title}</Eyebrow>
              <h2 id="fam-title" className="h2">Here for someone you love? <em>This is for you too.</em></h2>
              <p className="sv-fam__lead">
                {serviceArea('for-families').title} offers guidance for the people who love someone with an addiction. You do not have to
                wait for the person to be ready before you ask for guidance.
              </p>
              <p className="sv-fam__body">
                Addiction touches everyone close to it. Families deserve information, guidance and care too. Families often find guidance
                helps them to:
              </p>
            </Reveal>
            <Reveal as="ul" className="sv-fam__list" delay={80}>
              {familyReasons.map((r) => <li key={r}><Icon name="check" />{r}</li>)}
            </Reveal>
            <Reveal className="sv-fam__actions" delay={120}>
              <Link href="/for-families" className="btn btn--primary">Visit the For Families page</Link>
              <a href={telHref} className="btn btn--ghost">Speak with our team</a>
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

      {/* 09. WHAT SUPPORT MAY LOOK LIKE: image-led mosaic separating centre activities from general principles */}
      <section className="sv-env section" aria-labelledby="env-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>The wider recovery environment</Eyebrow>
              <h2 id="env-title" className="h2">What support <em>may</em> look like.</h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Services rarely work alone. These are the threads that connect them. Some come from our centre’s own activity chart and
                photographs; others are general recovery principles to ask the team about.
              </p>
              <ul className="sv-env__legend" aria-label="Key">
                <li><span className="sv-dot sv-dot--centre" aria-hidden="true" />On the centre’s activity chart</li>
                <li><span className="sv-dot sv-dot--principle" aria-hidden="true" />General recovery principle</li>
              </ul>
            </Reveal>
          </div>

          <ul className="sv-mosaic">
            {environment.map((e, i) => (
              <Reveal as="li" key={e.key} className={`sv-tile sv-tile--${e.key}${'photo' in e ? ' sv-tile--photo' : ''}`} delay={(i % 3) * 90}>
                {'photo' in e && (
                  <figure className="sv-tile__fig">
                    <Photo src={e.photo.src} alt={e.photo.alt} sizes="(max-width: 899px) calc(100vw - 2.5rem), 700px" position={e.photo.position} />
                    <figcaption className="cap">{e.photo.caption}</figcaption>
                  </figure>
                )}
                <div className="sv-tile__body">
                  <p className={`sv-tile__status sv-tile__status--${e.status}`}>
                    <span className={`sv-dot sv-dot--${e.status}`} aria-hidden="true" />
                    {e.status === 'centre' ? 'On the centre’s activity chart' : 'General recovery principle'}
                  </p>
                  <h3 className="sv-tile__title">{e.title}</h3>
                  <p className="sv-tile__text">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="sv-env__fine">Activity chart timings are still to be confirmed by the centre. Photographs are of the centre and are used with privacy protections.</p>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="sv-faq faq-sec section" aria-labelledby="faq-title">
        <div className="wrap faq-sec__grid">
          <div className="faq-sec__head">
            <Eyebrow>Questions about services</Eyebrow>
            <h2 id="faq-title" className="h2">Before you <em>get in touch.</em></h2>
            <p className="lede">Answers to the questions people ask most about services. Anything not answered here is best asked directly.</p>
            <a href={telHref} className="link-arrow">Call {site.contact.phoneDisplay}</a>
          </div>
          <Faq items={serviceFaqs} />
        </div>
      </section>

      {/* 11. MEDICAL AND EMERGENCY GUIDANCE: kept apart from ordinary service descriptions */}
      <section id="emergency" className="sv-sos section section--compact" aria-labelledby="sos-title">
        <div className="wrap">
          <Reveal className="sv-sos__panel">
            <div className="sv-sos__call">
              <p className="sv-sos__label">Medical emergency</p>
              <a href="tel:112" className="sv-sos__num" aria-label={`Call ${site.emergency.number}, ${site.emergency.label}`}>{site.emergency.number}</a>
              <p className="sv-sos__what">{site.emergency.label}</p>
              <p className="sv-sos__or">Or go to the nearest hospital.</p>
            </div>
            <div className="sv-sos__body">
              <h2 id="sos-title" className="sv-sos__title">Website enquiries are not an emergency service.</h2>
              <p className="sv-sos__intro">Do not wait for a callback from any centre if someone:</p>
              <ul className="sv-sos__list">
                <li><strong>may have overdosed:</strong> unresponsive, very slow or noisy breathing, blue lips;</li>
                <li><strong>is having a seizure or has collapsed;</strong></li>
                <li><strong>has severe withdrawal symptoms:</strong> confusion, hallucinations, a very high heart rate, severe vomiting or being unable to keep fluids down;</li>
                <li><strong>is at immediate risk of harming themselves:</strong> call 112, go to the nearest hospital, or stay with them until help arrives.</li>
              </ul>
              <p className="sv-sos__before">
                <strong>Before stopping alcohol or sedatives.</strong> Stopping suddenly after heavy, long-term use can cause serious
                withdrawal. Seek medical guidance first.
              </p>
              <p className="sv-sos__fine">This is general safety information and does not replace advice from a doctor.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12. FINAL CTA (shared component: phone, WhatsApp, callback, confidentiality) */}
      <ClosingCta />
    </>
  );
}
