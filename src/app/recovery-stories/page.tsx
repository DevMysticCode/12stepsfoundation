import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, ClosingCta, Eyebrow, Photo } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { site, telHref, whatsappHref } from '@/config/site';
import './stories.css';

export const metadata = pageMeta({
  title: 'Recovery Stories',
  description: 'How 12Steps Foundation will share recovery stories: only with permission, with identities protected, and never fabricated.',
  path: '/recovery-stories',
});

const promises = [
  ['Permission first', 'A story is shared only with the clear, informed, written consent of the person who lived it, who may withdraw it at any time.'],
  ['Identity protected', 'Names, faces and identifying details stay private unless the person chooses otherwise. Many will choose to remain anonymous, and that is respected.'],
  ['Nothing invented', 'We do not write stories on anyone’s behalf, use actors or stock photographs, or publish success statistics we cannot prove.'],
  ['Honest about the road', 'Recovery has setbacks. Stories are not presented as before-and-after promises, and no one’s outcome is a guarantee for another’s.'],
];

export default function Stories() {
  return (
    <>
      <Breadcrumbs trail={[{ name: 'Recovery Stories', path: '/recovery-stories' }]} />

      <section className="page-hero page-hero--forest hero-dark on-dark">
        <div className="wrap">
          <Eyebrow>Recovery stories</Eyebrow>
          <h1 className="display">Stories belong to the people who <em>lived them.</em></h1>
          <p className="lede">There are no stories here yet. This page will hold real stories, shared freely, once the people who lived them are ready.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap cols2">
          <Reveal><h2 className="h2">How we will share stories</h2></Reveal>
          <Reveal as="ol" className="st-promises" delay={100}>
            {promises.map(([t, d]) => (
              <li key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section st-shared">
        <div className="wrap split">
          <Reveal>
            <Photo
              src="/images/gathering-circle"
              alt="Residents and visitors seated together in the centre’s hall for a recovery anniversary, with balloons on the wall; faces blurred for privacy"
              sizes="(max-width: 899px) 100vw, 55vw"
            />
            <p className="cap">A recovery anniversary at the centre. Faces are blurred. This is not a testimonial; it shows the community around recovery.</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="h2">Milestones are <em>marked together.</em></h2>
            <p className="lede">
              Anniversaries are moments the whole community shares in. Individual stories will appear here only when the people who lived
              them are ready, and on their terms.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sage">
        <div className="wrap cols2">
          <Reveal>
            <h2 className="h2">Would you like to <em>share yours?</em></h2>
            <p className="lede">
              If you are in recovery and want to tell your story, in your own words and on your terms, you can speak with the team first.
              There is no pressure, and you can decide later.
            </p>
          </Reveal>
          <Reveal delay={100} className="st-invite">
            <div className="actions">
              <a href={telHref} className="btn btn--primary">Call {site.contact.phoneDisplay}</a>
              <a href={whatsappHref('Hello, I would like to ask about sharing my recovery story.')} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--noarrow">WhatsApp</a>
            </div>
            <p className="note">Looking for support yourself? <Link href="/contact#get-help">Request a confidential callback</Link>.</p>
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
