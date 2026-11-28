import Image from 'next/image';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, ClosingCta, Eyebrow } from '@/components/ui';
import JourneyMap from '@/components/JourneyMap';
import Reveal from '@/components/Reveal';
import { schedule, scheduleParts, steps, toDateTime, toMinutes } from '@/content/general';

export const metadata = pageMeta({
  title: 'Our 12-Step Recovery Approach',
  description:
    'How the 12-step recovery philosophy shapes support at 12Steps Foundation: honesty, hope, faith, courage, change and recovery, and why every journey is different.',
  path: '/approach',
  image: '/images/sharing-session-1600.webp',
});

/** The six principles on the 12 Steps board at the centre, with the page's existing descriptions. */
const pillars = [
  ['Honesty', 'Telling the truth about what is happening, first to yourself, then to others, is where change usually begins.'],
  ['Hope', 'Believing that things can be different, even when it is hard to see how.'],
  ['Faith', 'Trust in a process, in people, and for many in something greater than themselves.'],
  ['Courage', 'Facing difficult feelings and choices, one at a time.'],
  ['Change', 'Small daily choices that, over time, become a different way of living.'],
  ['Recovery', 'An ongoing journey, not a finish line.'],
];

const onThisPage = [
  { href: '#steps', label: 'The twelve steps' },
  { href: '#principles', label: 'Six words' },
  { href: '#not-linear', label: 'Not a straight line' },
  { href: '#daily-rhythm', label: 'Daily rhythm' },
];

/**
 * "Recovery is not linear" illustration. Coordinates are percentages of the drawing area.
 * Labels restate the section's own text (forward, pause, step back, support needed next); they are not programme stages.
 */
const route = [
  { x: 30, y: 4, kind: 'start', label: 'Reaching out', sub: 'A courageous first step' },
  { x: 70, y: 22, kind: 'go', label: 'Moving forward', sub: 'At a pace that is theirs' },
  { x: 46, y: 39, kind: 'pause', label: 'A pause', sub: 'Progress can slow' },
  { x: 68, y: 58, kind: 'back', label: 'A step back', sub: 'Not a failure. Information.' },
  { x: 28, y: 74, kind: 'go', label: 'Support adjusts', sub: 'What is needed next' },
  { x: 62, y: 90, kind: 'go', label: 'Forward again', sub: 'The journey continues' },
] as const;

/** Shape of the day: each part's share of the waking day, and where each activity falls on it. */
const DAY_START = toMinutes(schedule[0].time);
const DAY_END = toMinutes(schedule[schedule.length - 1].time);
const dayPos = (t: string) => ((toMinutes(t) - DAY_START) / (DAY_END - DAY_START)) * 100;
const partBounds = scheduleParts.map((p, i) => {
  const from = i === 0 ? DAY_START : toMinutes(p.items[0].time);
  const nextPart = scheduleParts[i + 1];
  const to = nextPart ? toMinutes(nextPart.items[0].time) : DAY_END;
  return { name: p.name, share: to - from };
});

/** A tiny sun-position mark per part of the day (decorative). */
const sunX = [22, 50, 78];

export default function Approach() {
  return (
    <>
      {/* A. HERO: editorial headline, one primary action, on-page navigation and a wide photograph with a twelve-step trail */}
      <section className="ap-hero" aria-labelledby="ap-hero-title">
        <div className="wrap">
          <Breadcrumbs trail={[{ name: 'Our Approach', path: '/approach' }]} />
          <div className="ap-hero__grid">
            <div className="ap-hero__head">
              <Eyebrow>Our approach</Eyebrow>
              <h1 id="ap-hero-title" className="display ap-hero__title">One step. Then <em>another.</em></h1>
            </div>
            <div className="ap-hero__intro">
              <p className="lede">
                The twelve-step philosophy is a framework for recovery built on honesty, community and personal change. It is a widely
                used approach. It is not a medical treatment, and it works best alongside professional medical and counselling support.
              </p>
              <div className="actions">
                <a href="#steps" className="btn btn--primary">Explore the twelve steps</a>
              </div>
            </div>
          </div>

          <nav className="ap-toc" aria-label="On this page">
            <p className="label">On this page</p>
            <ol>
              {onThisPage.map((l, i) => (
                <li key={l.href}><a href={l.href}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{l.label}</a></li>
              ))}
            </ol>
          </nav>

          <figure className="ap-hero__media">
            <div className="ap-hero__frame">
              <Image
                src="/images/sharing-session-1600.webp"
                alt="Residents and visitors seated together in the centre's hall during a sharing session, some applauding"
                fill
                preload
                sizes="(max-width: 1240px) calc(100vw - 2.5rem), 1144px"
                style={{ objectFit: 'cover', objectPosition: '50% 58%' }}
              />
              <div className="ap-hero__trail" aria-hidden="true">
                <p>Twelve steps <span>·</span> one at a time</p>
                <ol>
                  {steps.map((s) => <li key={s.n} style={{ ['--i' as string]: s.n }}>{s.n}</li>)}
                </ol>
              </div>
            </div>
            <figcaption className="cap">A sharing session at the centre. Shown with the consent of those pictured.</figcaption>
          </figure>
        </div>
      </section>

      {/* B. THE TWELVE STEPS: the centrepiece. Shared component and content source with the homepage. */}
      <section id="steps" className="approach ap-steps section on-dark on-dark--deep" aria-labelledby="steps-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>The twelve-step journey</Eyebrow>
              <h2 id="steps-title" className="h2">The twelve steps, <em>and why they are not a straight line.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lede">
                Select any step to read what it means, why it can matter and a question to reflect on. Take them in order, or at your own
                pace.
              </p>
            </Reveal>
          </div>
          <JourneyMap
            showPrinciples={false}
            programmeNote="The centre’s specific 12-step methodology and the wording of each step are to be supplied by the centre and verified before publication. Nothing here describes a method the centre has not confirmed."
          />
        </div>
      </section>

      {/* C. SIX WORDS: an editorial index of the six principles, each set large */}
      <section id="principles" className="ap-words section" aria-labelledby="words-title">
        <div className="wrap ap-words__grid">
          <Reveal className="ap-words__head">
            <Eyebrow>Principles displayed at our centre</Eyebrow>
            <h2 id="words-title" className="h2">Six words we <em>return to.</em></h2>
            <p className="ap-words__intro">The six principles named on the 12 Steps board in our hall. Simple words, returned to again and again.</p>
          </Reveal>
          <ol className="ap-words__list">
            {pillars.map(([t, d], i) => (
              <Reveal as="li" key={t} className="ap-word" delay={(i % 3) * 70}>
                <span className="ap-word__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="ap-word__t">{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* D. RECOVERY IS NOT LINEAR: copy beside an illustrated, winding route */}
      <section id="not-linear" className="ap-path section" aria-labelledby="path-title">
        <div className="wrap ap-path__grid">
          <Reveal className="ap-path__copy">
            <Eyebrow>Every journey is different</Eyebrow>
            <h2 id="path-title" className="h2">Recovery is <em>not linear.</em></h2>
            <p className="ap-path__lead">
              People move forward, pause, and sometimes step back. A setback is not a failure. It is information about what support is
              needed next.
            </p>
            <ul className="ap-path__needs">
              <li>Some people need medical care to stop safely.</li>
              <li>Some need to be away from familiar surroundings for a time.</li>
              <li>Some need their family involved from the start.</li>
            </ul>
            <p className="ap-path__why">This is why we begin with listening and individual assessment, not a fixed plan.</p>
            <p>
              The twelve-step approach is one part of a wider picture that also includes counselling, healthy routine, family support and
              aftercare.
            </p>
            <div className="actions"><Link href="/services" className="btn btn--primary">See programs &amp; services</Link></div>
          </Reveal>

          <Reveal as="figure" className="ap-path__visual" delay={120}>
            <div className="ap-route">
              <div className="ap-route__draw" aria-hidden="true">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
                  <path className="ap-route__line" d="M 30 4 C 30 13, 70 12, 70 22 C 70 30, 48 31, 46 39" />
                  <path className="ap-route__line ap-route__line--pause" d="M 46 39 C 44 44, 44 48, 46 52" />
                  <path className="ap-route__line" d="M 46 52 C 50 63, 70 66, 68 58 C 67 51, 57 52, 52 58 C 45 66, 28 65, 28 74 C 28 82, 62 81, 62 90" />
                  <path className="ap-route__line ap-route__line--open" d="M 62 90 C 62 95, 57 98, 52 100" />
                </svg>
                {route.map((m, i) => (
                  <span key={m.label} className={`ap-route__dot ap-route__dot--${m.kind}`} style={{ ['--x' as string]: `${m.x}%`, ['--y' as string]: `${m.y}%`, ['--i' as string]: i }} />
                ))}
              </div>
              <ol className="ap-route__labels">
                {route.map((m, i) => (
                  <li key={m.label} style={{ ['--y' as string]: `${m.y}%`, ['--i' as string]: i }} className={m.kind === 'back' ? 'is-back' : undefined}>
                    <strong>{m.label}</strong>
                    <span>{m.sub}</span>
                  </li>
                ))}
              </ol>
            </div>
            <figcaption className="ap-route__cap">An illustration, not a timeline. Every person’s route and pace are different.</figcaption>
          </Reveal>
        </div>
      </section>

      {/* E. A SHARED DAILY RHYTHM: the activity chart, grouped into three parts of the day */}
      <section id="daily-rhythm" className="ap-day section" aria-labelledby="day-title">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <Reveal>
              <Eyebrow>Daily routine</Eyebrow>
              <h2 id="day-title" className="h2">A shared <em>daily rhythm.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="ap-day__note">
                <span className="tag">Timings to be confirmed</span>
                From the activity chart displayed at the centre. Timings are confirmed by the team.
              </p>
            </Reveal>
          </div>

          <Reveal className="ap-dayline">
            <div aria-hidden="true">
            <div className="ap-dayline__track" style={{ gridTemplateColumns: partBounds.map((b) => `${b.share}fr`).join(' ') }}>
              {partBounds.map((b) => <span key={b.name} className={`ap-dayline__seg ap-dayline__seg--${b.name.toLowerCase()}`} />)}
              {schedule.map((s) => <i key={s.time + s.label} style={{ left: `${dayPos(s.time)}%` }} />)}
            </div>
            <div className="ap-dayline__times" style={{ gridTemplateColumns: partBounds.map((b) => `${b.share}fr`).join(' ') }}>
              {scheduleParts.map((p) => <span key={p.name}>{p.items[0].time}</span>)}
              <span className="ap-dayline__end">{schedule[schedule.length - 1].time}</span>
            </div>
            </div>
          </Reveal>

          <div className="ap-day__parts">
            {scheduleParts.map((p, i) => (
              <Reveal key={p.name} className={`ap-day__part ap-day__part--${p.name.toLowerCase()}`} delay={i * 90}>
                <h3 className="ap-day__head">
                  <svg className="ap-day__sun" viewBox="0 0 100 44" aria-hidden="true" focusable="false">
                    <path d="M 6 40 Q 50 -10, 94 40" />
                    <line x1="0" y1="40" x2="100" y2="40" />
                    <circle cx={sunX[i]} cy={i === 1 ? 15 : 27} r="6" />
                  </svg>
                  <span className="ap-day__name">{p.name}</span>
                  <span className="sr-only">, </span>
                  <span className="ap-day__range">{p.items[0].time} – {p.items[p.items.length - 1].time}</span>
                </h3>
                <ol className="ap-day__list">
                  {p.items.map((s) => (
                    <li key={s.time + s.label}><time dateTime={toDateTime(s.time)}>{s.time}</time><span>{s.label}</span></li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
