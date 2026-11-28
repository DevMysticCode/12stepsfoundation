'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { steps, stepsAttribution, principles } from '@/content/general';

const W = 1000;
const H = 280;
const r = (n: number) => Math.round(n * 10) / 10; // rounded so server and client render identical paths

// 12 nodes along a gentle, non-linear S-curve
const pts = steps.map((_, i) => ({
  x: r(50 + i * (900 / 11)),
  y: r(H / 2 + Math.sin(i * 0.9) * 82 * (i % 2 === 0 ? 1 : 0.8)),
}));
const pathFor = (p: typeof pts) =>
  p.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = p[i - 1];
    const cx = r((prev.x + pt.x) / 2);
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');
const fullPath = pathFor(pts);
const pad = (n: number) => String(n).padStart(2, '0');
const LAST = steps.length - 1;

/**
 * Interactive twelve-step pathway.
 * Desktop: nodes sit on a winding path. Mobile: the same list becomes a swipeable strip.
 * Keyboard: Tab to the pathway, then arrow keys / Home / End. All step panels are stacked
 * in one grid cell so the panel height never changes when switching (no layout shift).
 */
export default function JourneyMap({ footer }: { footer?: ReactNode } = {}) {
  const [active, setActive] = useState(0);
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]));
  const [announce, setAnnounce] = useState('');
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const strip = useRef<HTMLOListElement>(null);

  const go = (i: number, focus = false) => {
    const n = Math.max(0, Math.min(LAST, i));
    setActive(n);
    setVisited((v) => (v.has(n) ? v : new Set(v).add(n)));
    setAnnounce(`Step ${n + 1} of ${steps.length}: ${steps[n].title}`);
    if (focus) btns.current[n]?.focus({ preventScroll: true });
  };

  // Keep the active step visible inside the mobile strip (scrolls the strip only, never the page)
  useEffect(() => {
    const list = strip.current;
    const btn = btns.current[active];
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;
    const li = btn.parentElement as HTMLElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({ left: li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [active]);

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: LAST };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key], true);
    }
  };

  const state = (i: number) => (i === active ? 'is-active' : i < active || visited.has(i) ? 'is-visited' : 'is-upcoming');
  const prev = steps[active - 1];
  const next = steps[active + 1];

  return (
    <div className="journey">
      <div className="journey__map" role="group" aria-label="The twelve steps. Use the arrow keys to move between steps." onKeyDown={onKey}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" preserveAspectRatio="none">
          <path d={fullPath} className="journey__path" />
          {active > 0 && <path d={pathFor(pts.slice(0, active + 1))} className="journey__path journey__path--done" />}
        </svg>
        <ol className="journey__nodes" ref={strip}>
          {steps.map((s, i) => (
            <li key={s.n} style={{ ['--x' as string]: `${(pts[i].x / W) * 100}%`, ['--y' as string]: `${(pts[i].y / H) * 100}%` }}>
              <button
                ref={(el) => { btns.current[i] = el; }}
                type="button"
                className={`journey__node ${state(i)}`}
                aria-current={i === active ? 'step' : undefined}
                aria-label={`Step ${s.n}: ${s.title}${i !== active && visited.has(i) ? ' (viewed)' : ''}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => go(i)}
              >
                <span className="journey__node-n" aria-hidden="true">{s.n}</span>
                <span className="journey__node-theme" aria-hidden="true">{s.theme}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="journey__panel">
        <p className="sr-only" aria-live="polite" aria-atomic="true">{announce}</p>
        <div className="journey__slides">
          {steps.map((s, i) => (
            <article
              key={s.n}
              className={`journey__slide${i === active ? ' is-active' : ''}`}
              aria-hidden={i !== active}
              inert={i !== active}
              aria-labelledby={`journey-step-${s.n}`}
            >
              <header className="journey__head">
                <span className="journey__num" aria-hidden="true">{pad(s.n)}</span>
                <div>
                  <p className="journey__theme"><span className="sr-only">Step {s.n} of {steps.length}. </span>{s.theme}</p>
                  <h3 id={`journey-step-${s.n}`} className="journey__title">{s.title}</h3>
                </div>
              </header>
              <div className="journey__cols">
                <p className="journey__desc">{s.description}</p>
                <div className="journey__why">
                  <p className="journey__label">Why this step matters</p>
                  <p>{s.whyItMatters}</p>
                </div>
              </div>
              <div className="journey__reflect">
                <p className="journey__label">Reflection</p>
                <p className="journey__question">{s.reflection}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="journey__nav">
          <div className="journey__progress">
            <p className="journey__count" aria-hidden="true">Step <b>{active + 1}</b> of {steps.length}</p>
            <div
              className="journey__bar"
              role="progressbar"
              aria-label="Progress through the twelve steps"
              aria-valuemin={1}
              aria-valuemax={steps.length}
              aria-valuenow={active + 1}
              aria-valuetext={`Step ${active + 1} of ${steps.length}`}
            >
              <span style={{ transform: `scaleX(${(active + 1) / steps.length})` }} />
            </div>
          </div>
          <div className="journey__btns">
            <button type="button" onClick={() => go(active - 1)} disabled={!prev} aria-label={prev ? `Previous step: ${prev.n}, ${prev.title}` : 'Previous step'}>
              <span aria-hidden="true">←</span> Previous
            </button>
            <button type="button" onClick={() => go(active + 1)} disabled={!next} aria-label={next ? `Next step: ${next.n}, ${next.title}` : 'Next step'}>
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      <aside className="journey__source" aria-label="About these step descriptions">
        <span className="tag tag--dark">{stepsAttribution.status}</span>
        <p>{stepsAttribution.note}</p>
      </aside>

      <div className={`journey__foot${footer ? ' journey__foot--split' : ''}`}>
        <div className="journey__principles">
          <p className="journey__principles-label">On the 12 Steps board at our centre</p>
          <ul aria-label="Principles displayed at the centre">
            {principles.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        {footer}
      </div>
    </div>
  );
}
