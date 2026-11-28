import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, ClosingCta, Eyebrow, Photo } from '@/components/ui';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import { familySigns, faqs, resources } from '@/content/general';
import { site, telHref, whatsappHref } from '@/config/site';

export const metadata = pageMeta({
  title: 'Family Support for Addiction',
  description:
    'Guidance for families: recognising the signs of addiction, understanding it, approaching a loved one, what rehabilitation involves, and how to get professional guidance in Odisha.',
  path: '/for-families',
});

/* ---------------------------------------------------------------------------
   CONTENT RULES FOR THIS PAGE
   Every sentence restates content already on the site: the family signs, FAQ
   and family guides in content/general.ts, and the Programs & Services page.
   Nothing here names staff, qualifications, facilities, durations, admission
   rules or outcomes, and nothing suggests a family can make someone recover.
   MEDICAL SAFETY WORDING (the conversation-guide safety note and the emergency
   panel) is restated from the existing FAQ and guides; it still needs review by
   a qualified medical professional before launch.
   --------------------------------------------------------------------------- */

const guide = (slug: string) => resources.find((r) => r.slug === slug)!;
const faq = (start: string) => faqs.find((f) => f.q.startsWith(start))!;

/** Recognising the signs: the seven existing signs, grouped under plain category labels. */
const signGroups = [
  { label: 'Behavioural changes', starts: ['Changes in mood', 'Hiding use'] },
  { label: 'Relationships and social withdrawal', starts: ['Withdrawing from'] },
  { label: 'Everyday responsibilities', starts: ['Problems at work'] },
  { label: 'Financial changes', starts: ['Money going missing'] },
  { label: 'Physical changes', starts: ['Physical changes', 'Needing more'] },
].map((g) => ({ label: g.label, items: familySigns.filter((s) => g.starts.some((p) => s.startsWith(p))) }));
// Any sign added to content/general.ts later still appears, in the last group.
const ungrouped = familySigns.filter((s) => !signGroups.some((g) => g.items.includes(s)));
signGroups[signGroups.length - 1].items.push(...ungrouped);

/** Approaching someone you love: the five existing recommendations, each with a short heading. */
const talkSteps = [
  { icon: 'clock', title: 'Choose a calm moment', text: 'Pick a calm moment when they are sober and you are not angry.' },
  { icon: 'talk', title: 'Speak from care, not blame', text: 'Say what you have noticed and how you feel, rather than accusing.' },
  { icon: 'ear', title: 'Listen, and be patient', text: 'Listen. Expect defensiveness and be ready to try again another day.' },
  { icon: 'path', title: 'Offer one next step', text: 'Offer a concrete next step, such as speaking to someone together.' },
  { icon: 'shield', title: 'Keep your word', text: 'Avoid threats you will not carry out.' },
] as const;

/** What to expect when you call: the four existing stages. */
const expect = [
  { icon: 'phone', title: 'A listening first call', text: 'Tell us what is happening in your own words. You do not need medical terms or a decision.' },
  { icon: 'info', title: 'Honest information', text: 'What addiction is, what treatment can and cannot do, and what options may exist for your situation.' },
  { icon: 'assess', title: 'Individual assessment', text: 'The right plan depends on the person. It is confirmed after assessment by the centre’s team, not decided in advance.' },
  { icon: 'people', title: 'Your role, explained', text: 'How family can support recovery without carrying all of it, and how to look after yourself too.' },
] as const;

/** Family wellbeing. Source: "Looking after yourself as a family member" and "How to talk to someone you love". */
const wellbeing = [
  {
    icon: 'heart',
    title: 'Your wellbeing matters too.',
    text: 'Living with someone’s addiction can bring fear, anger, exhaustion, guilt and grief, often all at once. These feelings are normal. Try to keep some routine for yourself: sleep, meals, time outside, and people you can talk to honestly.',
  },
  {
    icon: 'boundary',
    title: 'Healthy boundaries are important.',
    text: 'It is possible to love someone and still set limits. Being clear about what you can and cannot do, without blame, is not abandonment.',
  },
  {
    icon: 'hand',
    title: 'Seeking support is not a failure.',
    text: 'You can ask for guidance from the centre even if your loved one is not yet ready. Support for families is a valid reason to get in touch.',
  },
] as const;

/** What you can do today: four practical actions, each pointing to where the detail lives. */
const today = [
  {
    title: 'Notice and understand what is happening',
    text: 'Note the changes you have seen and when they began. Remember that no single sign proves addiction.',
    link: { href: '/resources/signs-someone-needs-help', label: 'Read about the signs' },
  },
  {
    title: 'Choose a calm time to communicate',
    text: 'Wait for a quiet moment when they are sober and you are both calm, not the middle of an argument.',
    link: { href: '#talking', label: 'See the conversation guide' },
  },
  {
    title: 'Seek appropriate professional guidance',
    text: 'Call, send a WhatsApp message or request a callback. You do not need certainty, or their agreement, to ask.',
    link: { href: '/contact#get-help', label: 'Request a callback' },
  },
  {
    title: 'Take care of your own wellbeing',
    text: 'Keep some routine for yourself, and talk honestly with someone you trust about how you are coping.',
    link: { href: '/resources/looking-after-yourself-as-a-family-member', label: 'Read the self-care guide' },
  },
];

/** Myths and misunderstandings. Each "understanding" restates the existing guides and FAQ. */
const myths = [
  {
    topic: 'Willpower',
    myth: 'If they really wanted to stop, they would.',
    truth: 'Addiction changes how the brain handles reward, stress and self-control, which is why willpower alone is rarely enough. Treatment, support and time matter. Understanding this does not excuse harm.',
  },
  {
    topic: 'Shame and communication',
    myth: 'Shaming or confronting them will make them see sense.',
    truth: 'The person may already feel ashamed or defensive. Starting with care, and describing what you have noticed and how you feel, usually makes a conversation easier to continue.',
  },
  {
    topic: 'Setbacks and recovery',
    myth: 'A setback means recovery has failed.',
    truth: 'Recovery is usually gradual, and setbacks are common. It rarely follows a straight line. Reaching out early after a setback matters.',
  },
  {
    topic: 'Family responsibility',
    myth: 'It is up to the family to make them recover, and setting limits means you have stopped caring.',
    truth: 'Families can support recovery without carrying all of it. It is possible to love someone and still set limits, and being clear about what you can and cannot do is not abandonment.',
  },
];

/** Guides for families: the four existing articles. The self-care guide is featured. */
const featured = guide('looking-after-yourself-as-a-family-member');
const supporting = [
  { r: guide('signs-someone-needs-help'), label: 'Recognising', icon: 'eye' },
  { r: guide('how-to-talk-to-a-loved-one'), label: 'Communication', icon: 'talk' },
  { r: guide('what-to-expect-in-rehabilitation'), label: 'Rehabilitation', icon: 'door' },
];

/** Common questions: five ordinary questions. The emergency question is answered in its own panel below. */
const familyGets = faq('How can families get help');
const familyFaqs = [
  faq('How does the admission process work'),
  faq('Can family members visit'),
  faq('How does confidentiality work'),
  faq('What happens after rehabilitation'),
  // The original answer points to this page; that sentence is dropped here.
  { q: familyGets.q, a: familyGets.a.replace(/\s*Our For Families page has more\.$/, '') },
];

const chapters = [
  ['#signs', 'Recognising the signs'],
  ['#understanding', 'Understanding addiction'],
  ['#talking', 'Talking with them'],
  ['#calling', 'When you call'],
  ['#wellbeing', 'Your wellbeing'],
  ['#guides', 'Guides'],
  ['#questions', 'Questions'],
] as const;

/* ---------- Small line icons (decorative; always paired with visible text) ---------- */
const iconPaths: Record<string, ReactNode> = {
  phone: <path d="M5 3.5h3.5l1.8 4.6-2.3 1.4a11 11 0 0 0 5.5 5.5l1.4-2.3 4.6 1.8V18a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />,
  talk: <><path d="M3.5 5.5h11a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3h-2A1.5 1.5 0 0 1 2 13V7a1.5 1.5 0 0 1 1.5-1.5Z" /><path d="M16 9.5h3a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-1v2.5l-3-2.5h-3.5" /></>,
  assess: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2.75h6V4" /><path d="m8.75 12.5 2.25 2.25 4.25-4.5" /></>,
  path: <><path d="M12 21V3" /><path d="M5 5.5h10.5l2.5 2.5-2.5 2.5H5Z" /><path d="M19 12.5H8.5L6 15l2.5 2.5H19Z" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  ear: <><path d="M7 9.5a5 5 0 0 1 10 0c0 3-2.5 4-3.5 5.75S12.5 20 10 20a2.75 2.75 0 0 1-2.6-1.9" /><path d="M10 10a2 2 0 0 1 4 0c0 1.25-1.25 1.75-1.75 2.5" /></>,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6Z" /><path d="m8.75 12 2.25 2.25 4.25-4.5" /></>,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5.5" /><path d="M12 7.75h.01" /></>,
  people: <><circle cx="8.5" cy="8" r="3" /><circle cx="16.5" cy="9" r="2.5" /><path d="M3 19.5c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5" /><path d="M15 14.2c3.3-.6 6 1.4 6 4.8" /></>,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" />,
  boundary: <><circle cx="12" cy="12" r="8.5" strokeDasharray="2.6 2.6" /><circle cx="12" cy="12" r="3.25" /></>,
  hand: <><path d="M3 14.5h3.5l3.5 2.5h4.5a1.5 1.5 0 0 0 0-3H11" /><path d="M6.5 14.5 10 11h3.5l6 3.5a1.6 1.6 0 0 1-1.5 2.8L15 16" /><path d="M14.5 4.5a2 2 0 0 1 3 0 2 2 0 0 1 3 0c.8.9.6 2.2-.3 3L17.5 9.5 15 7.5c-.9-.8-1.1-2.1-.5-3Z" /></>,
  eye: <><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  door: <><path d="M3.5 21h17" /><path d="M6 21V3.5h9V21" /><path d="M15 6h3.5v15" /><path d="M12 12.5h.01" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></>,
};

function Icon({ name }: { name: string }) {
  return (
    <svg className="ff-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {iconPaths[name]}
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function Families() {
  return (
    <>
      {/* 01. HERO: editorial split with a real centre photograph */}
      <section className="ff-hero" aria-labelledby="ff-hero-title">
        <div className="wrap">
          <Breadcrumbs trail={[{ name: 'For Families', path: '/for-families' }]} />
          <div className="ff-hero__grid">
            <div className="ff-hero__copy">
              <Eyebrow>For families</Eyebrow>
              <h1 id="ff-hero-title" className="display ff-hero__title">
                You don’t have to figure this out <em>alone.</em>
              </h1>
              <p className="lede ff-hero__lede">
                If someone you love is struggling with alcohol or drugs, you are probably frightened, tired and unsure who to trust. You
                are not to blame, and you are not the only one.
              </p>
              <div className="ff-hero__actions">
                <a href={telHref} className="btn btn--primary ff-hero__call">
                  Call {site.contact.phoneDisplay}
                </a>
                <div className="ff-hero__alt">
                  <a href={whatsappHref('Hello, I am contacting you about a family member and would like some guidance.')} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--noarrow">
                    WhatsApp us
                  </a>
                  <Link href="/contact#get-help" className="btn btn--ghost btn--noarrow">Request a callback</Link>
                </div>
              </div>
              <p className="ff-assure">
                <Icon name="lock" />
                <span>
                  <strong>Free to enquire, in confidence.</strong> You can ask for guidance before your loved one is ready, and you are not
                  committing to anything by asking.
                </span>
              </p>
            </div>

            <figure className="ff-hero__media">
              <div className="ff-hero__frame">
                <Image
                  src="/images/office-conversation-1600.webp"
                  alt="Two visitors seated in conversation with a member of the team at a desk in the centre’s office, faces blurred"
                  fill
                  preload
                  sizes="(max-width: 899px) calc(100vw - 2.5rem), 540px"
                  style={{ objectFit: 'cover', objectPosition: '64% 72%' }}
                />
              </div>
              <figcaption className="cap">A conversation in the centre’s office, Nayagarh. Faces blurred for privacy.</figcaption>
            </figure>
          </div>

          <nav className="ff-chapters" aria-label="On this page">
            <p className="label">On this page</p>
            <ul>
              {chapters.map(([href, label]) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 02. RECOGNISING THE SIGNS: the disclaimer leads; the seven signs are grouped, never scored */}
      <section id="signs" className="ff-signs section" aria-labelledby="signs-title">
        <div className="wrap ff-signs__grid">
          <Reveal className="ff-signs__intro">
            <Eyebrow>Recognising the signs</Eyebrow>
            <h2 id="signs-title" className="h2">What families often <em>notice first.</em></h2>
            <p className="lede">
              Changes often arrive slowly and are easy to explain away one at a time. These are some of the things families describe.
            </p>
            <figure className="ff-pattern">
              <svg viewBox="0 0 320 190" aria-hidden="true" focusable="false">
                <circle cx="120" cy="80" r="58" className="ff-pattern__a" />
                <circle cx="200" cy="80" r="58" className="ff-pattern__b" />
                <circle cx="160" cy="128" r="58" className="ff-pattern__c" />
                <circle cx="160" cy="98" r="5" className="ff-pattern__dot" />
                <text x="98" y="66" textAnchor="middle">Mood</text>
                <text x="222" y="66" textAnchor="middle">Money</text>
                <text x="160" y="160" textAnchor="middle">Routine</text>
              </svg>
              <figcaption>
                <strong>No single sign proves addiction, and many have other causes.</strong> If several appear together or continue, it is
                reasonable to ask for guidance.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="ff-signs__list" delay={100}>
            <h3 className="sr-only">Seven common observations</h3>
            {signGroups.map((g) => (
              <div key={g.label} className="ff-sgroup">
                <p className="ff-sgroup__label">{g.label}</p>
                <ul>
                  {g.items.map((s) => <li key={s}>{s}.</li>)}
                </ul>
              </div>
            ))}
            <p className="ff-signs__more">
              You do not need certainty before asking for guidance.{' '}
              <Link href="/resources/signs-someone-needs-help" className="link-arrow">Read the full guide</Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 03. UNDERSTANDING ADDICTION: full-width editorial story on deep forest */}
      <section id="understanding" className="ff-under section on-dark on-dark--deep" aria-labelledby="under-title">
        <div className="wrap">
          <Reveal className="ff-under__head">
            <Eyebrow>Understanding addiction</Eyebrow>
            <h2 id="under-title" className="ff-under__title">
              It is a health condition, <em>not a choice to hurt you.</em>
            </h2>
          </Reveal>

          <div className="ff-under__grid">
            <Reveal className="ff-under__body">
              <p>
                Addiction changes how the brain handles reward, stress and self-control. That is why promises are broken and trust is
                damaged, even when the person truly wants to stop.
              </p>
              <p>Recovery is possible. It is usually gradual, and setbacks are common. What helps most is steady, respectful support.</p>
              <Link href="/resources/understanding-addiction" className="link-arrow">Understanding addiction as a health condition</Link>
            </Reveal>
            <Reveal delay={120}>
              <blockquote className="ff-under__quote">
                <p>Understanding this does not excuse harm. It explains why willpower alone so rarely works, and why treatment, support and time matter.</p>
              </blockquote>
            </Reveal>
          </div>

          <figure className="ff-under__line">
            <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M0 78 C 40 78, 62 30, 92 44 C 124 60, 96 102, 76 82 C 58 62, 110 28, 150 56 C 182 78, 170 104, 150 92 C 128 78, 186 40, 232 56 C 268 68, 262 94, 248 88 C 232 80, 282 52, 330 60 C 420 74, 520 52, 640 50 C 760 48, 880 40, 992 38" />
              <circle cx="992" cy="38" r="6" />
            </svg>
            <figcaption>Recovery rarely follows a straight line.</figcaption>
          </figure>
        </div>
      </section>

      {/* 04. APPROACHING SOMEONE YOU LOVE: five-step conversation guide */}
      <section id="talking" className="ff-talk section" aria-labelledby="talk-title">
        <div className="wrap ff-talk__grid">
          <Reveal className="ff-talk__intro">
            <Eyebrow>Approaching someone you love</Eyebrow>
            <h2 id="talk-title" className="h2">A calmer way into a <em>difficult conversation.</em></h2>
            <p className="lede">
              There is no perfect script. You may need several conversations, and the first may not go well. That is common and does not
              mean it has failed.
            </p>
            <div className="ff-safety" role="note">
              <p className="ff-safety__title">Your safety comes first</p>
              <p>
                Avoid raising it in the middle of an argument or when someone is intoxicated. If you ever feel unsafe, step away. If anyone
                is in immediate danger, call <a href="tel:112">{site.emergency.number}</a>.
              </p>
            </div>
            <Link href="/resources/how-to-talk-to-a-loved-one" className="btn btn--primary ff-talk__cta">Read the full guide</Link>
          </Reveal>

          <ol className="ff-talk__steps">
            {talkSteps.map((s, i) => (
              <Reveal as="li" key={s.title} className="ff-tstep" delay={i * 70}>
                <span className="ff-tstep__n" aria-hidden="true">{i + 1}</span>
                <div className="ff-tstep__body">
                  <h3 className="ff-tstep__title"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <span className="ff-tstep__mark"><Icon name={s.icon} /></span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 05. WHAT TO EXPECT WHEN YOU CALL: horizontal timeline on desktop, vertical on mobile */}
      <section id="calling" className="ff-call section" aria-labelledby="call-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>What to expect when you call</Eyebrow>
              <h2 id="call-title" className="h2">What happens if I <em>contact the centre?</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Many families hesitate because they are not sure what happens next. A first call is a conversation, not a commitment.
              </p>
            </Reveal>
          </div>

          <ol className="ff-stages">
            {expect.map((s, i) => (
              <Reveal as="li" key={s.title} className="ff-stage" delay={i * 110}>
                <span className="ff-stage__marker"><Icon name={s.icon} /></span>
                <span className="ff-stage__n">Stage {pad(i + 1)}</span>
                <h3 className="ff-stage__title">{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="ff-call__foot">
            <p className="ff-call__note">
              An enquiry does not guarantee admission or a particular treatment. Admission steps, documents and any medical assessment are
              confirmed directly by the centre.
            </p>
            <div className="ff-call__actions">
              <a href={telHref} className="btn btn--primary">Call for Support</a>
              <Link href="/contact#get-help" className="btn btn--ghost">Request a callback</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 06. FAMILY WELLBEING: photograph beside three principles */}
      <section id="wellbeing" className="ff-well section" aria-labelledby="well-title">
        <div className="wrap ff-well__grid">
          <Reveal className="ff-well__media img-in">
            <Photo
              src="/images/gathering-anniversary"
              alt="Residents and visitors gathered in the centre’s hall for a recovery anniversary, with balloons on the wall; faces blurred for privacy"
              sizes="(max-width: 899px) calc(100vw - 2.5rem), 520px"
              position="50% 40%"
            />
            <p className="cap">A Narcotics Anonymous recovery anniversary at the centre, November 2026. Faces blurred for privacy.</p>
          </Reveal>

          <div className="ff-well__copy">
            <Reveal>
              <Eyebrow>Family wellbeing</Eyebrow>
              <h2 id="well-title" className="h2">You can support someone <em>without carrying everything alone.</em></h2>
              <p className="ff-well__lead">
                Recovery belongs to the person who is struggling. You can support it, but you cannot do it for them, and you do not have
                to hold everything together on your own.
              </p>
            </Reveal>
            <ul className="ff-well__list">
              {wellbeing.map((w, i) => (
                <Reveal as="li" key={w.title} delay={i * 90}>
                  <span className="ff-well__mark"><Icon name={w.icon} /></span>
                  <div>
                    <h3 className="ff-well__title">{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal>
              <p className="ff-well__fine">
                If you feel overwhelmed or hopeless, please speak with a doctor or counsellor. If you are in crisis, call{' '}
                <a href="tel:112">{site.emergency.number}</a>.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07. WHAT YOU CAN DO TODAY: four practical actions on forest */}
      <section className="ff-today section on-dark" aria-labelledby="today-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>What you can do today</Eyebrow>
              <h2 id="today-title" className="h2">Four small steps, <em>starting now.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">You do not have to solve everything at once. Each of these can be done today, in any order.</p>
            </Reveal>
          </div>
          <ol className="ff-today__list">
            {today.map((t, i) => (
              <Reveal as="li" key={t.title} className="ff-act" delay={i * 90}>
                <span className="ff-act__n" aria-hidden="true">{pad(i + 1)}</span>
                <h3 className="ff-act__title">{t.title}</h3>
                <p>{t.text}</p>
                {t.link.href.startsWith('#') ? (
                  <a href={t.link.href} className="ff-act__link">{t.link.label}</a>
                ) : (
                  <Link href={t.link.href} className="ff-act__link">{t.link.label}</Link>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 08. MYTHS AND MISUNDERSTANDINGS: myth / understanding comparison */}
      <section className="ff-myths section" aria-labelledby="myths-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Myths and misunderstandings</Eyebrow>
              <h2 id="myths-title" className="h2">What people often believe, <em>and a fuller picture.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                These beliefs are understandable, and many families have held them. A clearer picture can make the next conversation a little
                easier.
              </p>
            </Reveal>
          </div>

          <div className="ff-myths__table">
            <div className="ff-myths__cols" aria-hidden="true">
              <span />
              <span>Myth</span>
              <span>A fuller understanding</span>
            </div>
            {myths.map((m, i) => (
              <Reveal as="article" key={m.topic} className="ff-myth" delay={i * 70}>
                <h3 className="ff-myth__topic"><span aria-hidden="true">{pad(i + 1)}</span>{m.topic}</h3>
                <p className="ff-myth__myth">
                  <span className="ff-myth__label"><span className="ff-myth__x" aria-hidden="true" />Myth</span>
                  “{m.myth}”
                </p>
                <p className="ff-myth__truth">
                  <span className="ff-myth__label"><span className="ff-myth__tick" aria-hidden="true" />Understanding</span>
                  {m.truth}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 09. GUIDES FOR FAMILIES: featured self-care guide and three supporting guides */}
      <section id="guides" className="ff-guides section" aria-labelledby="guides-title">
        <div className="wrap">
          <div className="ff-guides__head">
            <Reveal>
              <Eyebrow>Guides for families</Eyebrow>
              <h2 id="guides-title" className="h2">Short guides, <em>read at your own pace.</em></h2>
            </Reveal>
            <Reveal delay={100}>
              <Link href="/resources" className="link-arrow">All resources</Link>
            </Reveal>
          </div>

          <div className="ff-guides__grid">
            <Reveal className="ff-feature img-in">
              <Link href={`/resources/${featured.slug}`} className="ff-feature__link">
                <Photo
                  src="/images/hall-prayer"
                  alt="Residents seated quietly on the floor of the centre’s hall, photographed from behind"
                  sizes="(max-width: 899px) calc(100vw - 2.5rem), 620px"
                  position="50% 60%"
                  className="ff-feature__photo"
                />
                <span className="ff-feature__body">
                  <span className="ff-meta">
                    <span className="ff-meta__cat">Your wellbeing</span>
                    <span>{featured.minutes} min read</span>
                  </span>
                  <span className="ff-feature__title">{featured.title}</span>
                  <span className="ff-feature__text">{featured.excerpt}</span>
                  <span className="more">Read guide</span>
                </span>
              </Link>
            </Reveal>

            <ul className="ff-guides__list">
              {supporting.map(({ r, label, icon }, i) => (
                <Reveal as="li" key={r.slug} delay={i * 90}>
                  <Link href={`/resources/${r.slug}`} className="ff-gcard">
                    <span className="ff-gcard__icon"><Icon name={icon} /></span>
                    <span className="ff-gcard__body">
                      <span className="ff-meta">
                        <span className="ff-meta__cat">{label}</span>
                        <span>{r.minutes} min read</span>
                      </span>
                      <span className="ff-gcard__title">{r.title}</span>
                      <span className="ff-gcard__text">{r.excerpt}</span>
                      <span className="more">Read guide</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. COMMON QUESTIONS: ordinary questions only; emergencies have their own panel */}
      <section id="questions" className="ff-faq faq-sec section" aria-labelledby="faq-title">
        <div className="wrap faq-sec__grid">
          <div className="faq-sec__head">
            <Eyebrow>Families ask</Eyebrow>
            <h2 id="faq-title" className="h2">Common questions.</h2>
            <p className="lede">If your question is not here, ask the team. There is no wrong question to ask.</p>
            <Link href="/contact" className="link-arrow">Contact the team</Link>
          </div>
          <Faq items={familyFaqs} withSchema={false} />
        </div>
      </section>

      {/* 11. MEDICAL EMERGENCY: compact safety panel. Wording restates the existing emergency FAQ. */}
      <section className="ff-sos section section--compact" aria-labelledby="sos-title">
        <div className="wrap">
          <div className="ff-sos__panel">
            <div className="ff-sos__call">
              <p className="ff-sos__label">Medical emergency</p>
              <a href="tel:112" className="ff-sos__num" aria-label={`Call ${site.emergency.number}, ${site.emergency.label}`}>{site.emergency.number}</a>
              <p className="ff-sos__what">{site.emergency.label}</p>
            </div>
            <div className="ff-sos__body">
              <h2 id="sos-title" className="ff-sos__title">In a medical emergency, do not wait for a callback.</h2>
              <p>
                Call <a href="tel:112">{site.emergency.number}</a> or go to the nearest hospital straight away. This applies to overdose,
                seizures, severe withdrawal, collapse, chest pain, or if someone is at risk of harming themselves.
              </p>
              <p className="ff-sos__fine">
                This website and our enquiry forms are not an emergency service, and a callback may not be immediate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA (shared component: phone, WhatsApp, callback, confidentiality) */}
      <ClosingCta
        title="You don’t have to carry this alone."
        text="Speak with our team. Tell us what is happening and we will help you understand what to do next."
      />
    </>
  );
}
