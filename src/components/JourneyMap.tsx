'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { steps, principles } from '@/content/general';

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

/**
 * Interactive presentation of the 12 steps along a winding (non-linear) path.
 * Step wording is intentionally empty until the centre supplies its approved text.
 * Keyboard: Tab to the steps, then arrow keys / Home / End to move between them.
 */
export default function JourneyMap() {
  const [active, setActive] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const step = steps[active];

  const go = (i: number, focus = false) => {
    const n = Math.max(0, Math.min(steps.length - 1, i));
    setActive(n);
    if (focus) btns.current[n]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: steps.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key], true);
    }
  };

  return (
    <div className="journey">
      <div className="journey__map" role="group" aria-label="The twelve steps. Choose a step to read about it." onKeyDown={onKey}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" preserveAspectRatio="none">
          <path d={fullPath} className="journey__path" />
          {active > 0 && <path d={pathFor(pts.slice(0, active + 1))} className="journey__path journey__path--done" />}
        </svg>
        <ol className="journey__nodes">
          {steps.map((s, i) => (
            <li key={s.n} style={{ left: `${(pts[i].x / W) * 100}%`, top: `${(pts[i].y / H) * 100}%` }}>
              <button
                ref={(el) => { btns.current[i] = el; }}
                type="button"
                className={i === active ? 'is-active' : i < active ? 'is-past' : ''}
                aria-pressed={i === active}
                aria-label={`Step ${s.n}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => go(i)}
              >
                {s.n}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="journey__panel">
        <div className="journey__count" aria-hidden="true">
          <span className="journey__num">{String(step.n).padStart(2, '0')}</span>
          <span className="journey__of">of 12</span>
        </div>
        <div className="journey__body" aria-live="polite">
          <p className="journey__label">Step {step.n}</p>
          {step.text ? (
            <p className="journey__text">{step.text}</p>
          ) : (
            <p className="journey__text">
              The wording and practice for each step is shared by the centre’s team directly, in conversation, at the right time for each person.
            </p>
          )}
          {!step.text && (
            <p className="journey__status">
              <span className="tag tag--dark">To be confirmed</span>
              Programme details for this step will be published here once supplied and verified by the centre.
            </p>
          )}
        </div>
        <div className="journey__nav">
          <div className="journey__bar" aria-hidden="true"><span style={{ width: `${((active + 1) / steps.length) * 100}%` }} /></div>
          <div className="journey__btns">
            <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous step">← Previous</button>
            <button type="button" onClick={() => go(active + 1)} disabled={active === steps.length - 1} aria-label="Next step">Next →</button>
          </div>
        </div>
      </div>

      <div className="journey__principles">
        <p className="journey__principles-label">On the 12 Steps board at our centre</p>
        <ul aria-label="Principles displayed at the centre">
          {principles.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </div>
  );
}
