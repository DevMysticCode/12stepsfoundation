import Image from 'next/image';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, EmergencyPanel, Eyebrow } from '@/components/ui';
import EnquiryForm from '@/components/EnquiryForm';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import { faqs } from '@/content/general';
import { site, telHref, whatsappHref } from '@/config/site';
import './contact.css';

export const metadata = pageMeta({
  title: 'Contact & Admissions',
  description:
    'Call, WhatsApp or request a confidential callback from 12Steps Foundation, Nisha Nibarana Kendra, Sai Vihar, College Road, Nayagarh, Odisha.',
  path: '/contact',
});

/* ---------------------------------------------------------------------------
   CONTENT RULES FOR THIS PAGE
   Every fact comes from config/site.ts (name, phone, WhatsApp, address, maps
   link, emergency number) or restates copy already published on the site.
   Nothing here names staff, qualifications, fees, durations, visiting hours,
   callback times or outcomes. If `site.contact.hours` is filled in later it is
   shown automatically; until then visitors are asked to call first.
   --------------------------------------------------------------------------- */

/** What happens after someone gets in touch. */
const flow = [
  { title: 'Reach out', text: 'Call, message on WhatsApp or send the callback form. A first contact carries no obligation.' },
  { title: 'Talk it through', text: 'A member of the team listens, answers questions and explains what support may be possible.' },
  { title: 'Assessment', text: 'The centre confirms the right next step after an individual assessment, including any medical needs.' },
  { title: 'Admission, if appropriate', text: 'Requirements and documents are explained directly by the centre, and families are involved throughout.' },
];

/**
 * Before-you-call questions. Each answer restates copy already on the site:
 * the "How can families get help?" and admission FAQs (content/general.ts), the
 * "no obligation" step above, the callback form's "This is for" options, and the
 * detox service guidance on medicines (content/services.ts). No new claims.
 */
const beforeYouCall = [
  {
    q: 'Can I enquire on behalf of someone else?',
    a: 'Yes. You do not have to wait for the person to be ready before you ask for guidance. Families and friends can call or message the team to talk through what is happening, learn how to approach a loved one, and understand what rehabilitation involves. The callback form lets you say whether the enquiry is for yourself, a family member or someone else.',
  },
  {
    q: 'Can I ask questions before deciding about admission?',
    a: 'Yes. Everything begins with a conversation, and a first contact carries no obligation. A member of the team will listen, answer your questions and explain the next steps. Nothing is decided on the website.',
  },
  {
    q: 'Is there anything I should have ready before I call?',
    a: 'You do not need to prepare anything or know the right words. If it helps, you could note what is being used, how much and for how long, and bring any current medicines and relevant medical history to the conversation, if you have them. Please share these by phone rather than through the online form.',
  },
];

const contactFaqs = [...faqs.slice(0, 5), ...beforeYouCall];

const pad = (n: number) => String(n).padStart(2, '0');
const mapsLabel = `Get directions to ${site.centreName} (opens Google Maps in a new tab)`;

/** The two icons that sit inside the hero's call and WhatsApp buttons. */
function Icon({ name }: { name: 'phone' | 'chat' }) {
  const paths = {
    phone: <path d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />,
    chat: <path d="M4.5 19.5l1.2-3.6A7.5 7.5 0 1 1 8.6 18.6Z M9 11h.01 M12.5 11h.01 M16 11h.01" />,
  };
  return (
    <svg className="ct-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

export default function Contact() {
  return (
    <>
      <Breadcrumbs trail={[{ name: 'Contact & Admissions', path: '/contact' }]} />

      {/* Hero: call first, WhatsApp second */}
      <section className="ct-hero" aria-labelledby="ct-hero-title">
        <div className="wrap">
          <div className="ct-hero__grid">
            <div>
              <Eyebrow>Contact &amp; admissions</Eyebrow>
              <h1 id="ct-hero-title" className="display ct-hero__title">
                Talk to someone who will <em>listen.</em>
              </h1>
              <p className="lede ct-hero__lede">
                Whether it is for you or someone you love, you can ask questions before making any decision. Calls and WhatsApp messages go
                to the same number at the centre.
              </p>

              <div className="ct-hero__actions">
                <a href={telHref} className="ct-hero__call">
                  <span className="ct-hero__call-icon"><Icon name="phone" /></span>
                  <span className="ct-hero__call-text">
                    <span className="ct-hero__call-label">Call</span>
                    <span className="ct-hero__call-num">{site.contact.phoneDisplay}</span>
                  </span>
                </a>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--noarrow ct-hero__wa">
                  <Icon name="chat" />
                  WhatsApp us
                </a>
              </div>

              <p className="ct-hero__urgent">
                Medical emergency? Call <a href="tel:112">{site.emergency.number}</a> now. <a href="#emergency">When to call 112</a>
              </p>
            </div>

            <figure className="ct-hero__media">
              <div className="ct-hero__frame">
                <Image
                  src="/images/office-conversation-1600.webp"
                  alt="A visitor seated across the desk from a member of the team in the centre’s office, faces blurred"
                  fill
                  preload
                  sizes="(max-width: 899px) calc(100vw - 2.5rem), 520px"
                  style={{ objectFit: 'cover', objectPosition: '30% 55%' }}
                />
              </div>
              <figcaption className="cap">The centre’s office in Nayagarh, where many first conversations happen. Faces blurred for privacy.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Ways to reach us: the phone leads */}
      <section className="ct-ways section" aria-labelledby="ct-ways-title">
        <div className="wrap">
          <Reveal className="ct-ways__head">
            <Eyebrow>Ways to reach us</Eyebrow>
            <h2 id="ct-ways-title" className="h2">Choose how you would like to <em>reach us.</em></h2>
            <p className="lede">Use whichever feels easiest.</p>
          </Reveal>

          <div className="ct-ways__grid">
            {/* A. Phone: the primary route */}
            <Reveal className="ct-way ct-way--call">
              <h3 className="ct-way__title">Call us</h3>
              <a href={telHref} className="ct-way__num" aria-label={`Call ${site.contact.phoneDisplay}`}>
                {site.contact.phoneDisplay}
              </a>
              <p className="ct-way__text">
                The quickest way to speak with someone. A member of the team will listen, answer questions and explain what support may be
                possible. A first contact carries no obligation.
              </p>
              <a href={telHref} className="btn btn--accent ct-way__btn">Call now</a>
            </Reveal>

            {/* B. WhatsApp: write instead of talk */}
            <Reveal className="ct-way ct-way--wa" delay={80}>
              <h3 className="ct-way__title">WhatsApp</h3>
              <p className="ct-way__text">
                Prefer to write first? Send a message and the team can reply or arrange a time to talk. Please keep medical details for a
                phone conversation.
              </p>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="link-arrow ct-way__link">
                Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>

            {/* C. Visit: the address as the hero of the tile */}
            <Reveal className="ct-way ct-way--visit" delay={160}>
              <h3 className="ct-way__title">Visit the centre</h3>
              <address className="ct-way__addr">
                <strong>{site.centreName}</strong>
                {site.address.lines.join(', ')},<br />
                {site.address.locality}, {site.address.region}, {site.address.country}
              </address>
              <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow ct-way__link" aria-label={mapsLabel}>
                Get directions
              </a>
            </Reveal>

            {/* D. Visiting hours: an honest instruction rather than invented times */}
            <Reveal className="ct-way ct-way--hours" delay={240}>
              <div>
                <h3 className="ct-way__title">Visiting hours</h3>
                <p className="ct-way__text">
                  {site.contact.hours ??
                    'Please call before you travel so the team can confirm a suitable time and make sure someone is available to meet you.'}
                </p>
              </div>
              <a href={telHref} className="btn btn--ghost btn--sm ct-way__hours-btn">Call to confirm a time</a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Confidential callback. #get-help is the site-wide "Request a callback" target. */}
      <section id="get-help" className="ct-callback section" aria-labelledby="ct-callback-title">
        <div className="wrap ct-callback__grid">
          <div className="ct-callback__intro">
            <Eyebrow>Confidential callback</Eyebrow>
            <h2 id="ct-callback-title" className="h2">Ask for a conversation, <em>not a commitment.</em></h2>
            <p className="lede">
              Leave a name and a number and a member of the team will call you back. Asking questions does not commit you, or anyone you are
              enquiring for, to admission.
            </p>

            <ul className="ct-promises">
              <li>
                <h3>Only what we need to call you</h3>
                <p>Your name, a mobile number and a convenient time. It is used only to contact you about your enquiry.</p>
              </li>
              <li>
                <h3>Keep medical details for the call</h3>
                <p>Please do not include medical details, diagnoses or other sensitive personal information in the form.</p>
              </li>
              <li>
                <h3>Callbacks are not instant</h3>
                <p>
                  We will try to call at the time you choose. If you would rather talk now, call{' '}
                  <a href={telHref}>{site.contact.phoneDisplay}</a>.
                </p>
              </li>
            </ul>

            <p className="ct-callback__privacy">
              Read how enquiries are handled in our <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>

          <EnquiryForm />
        </div>
      </section>

      {/* What happens next */}
      <section className="ct-next section on-dark" aria-labelledby="ct-next-title">
        <div className="wrap">
          <Reveal className="ct-next__head">
            <div>
              <Eyebrow>Admission enquiries</Eyebrow>
              <h2 id="ct-next-title" className="h2">What happens after <em>you reach out.</em></h2>
            </div>
            <p className="lede">
              Each step happens at a pace that suits you. Admission is never automatic: it depends on an individual assessment.
            </p>
          </Reveal>

          <ol className="ct-flow">
            {flow.map((s, i) => (
              <Reveal as="li" key={s.title} className={`ct-flow__step${i === flow.length - 1 ? ' ct-flow__step--last' : ''}`} delay={i * 90}>
                <span className="ct-flow__marker" aria-hidden="true">{pad(i + 1)}</span>
                <h3 className="ct-flow__title">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="ct-next__note">
            <p>
              <strong>Confirmed directly by the centre.</strong> Admission requirements, documents, any fees and the appropriate next step are
              confirmed directly by the centre. Nothing is decided through this website.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Common questions */}
      <section className="ct-faq section faq-sec" aria-labelledby="ct-faq-title">
        <div className="wrap faq-sec__grid">
          <div className="faq-sec__head">
            <Eyebrow>Before you call</Eyebrow>
            <h2 id="ct-faq-title" className="h2">Common <em>questions.</em></h2>
            <p className="lede">
              Straightforward answers to what people often ask first. If your question is not here, the team is happy to talk it through.
            </p>
            <a href={telHref} className="link-arrow">Ask the team: {site.contact.phoneDisplay}</a>
          </div>
          <Faq items={contactFaqs} withSchema={false} />
        </div>
      </section>

      <EmergencyPanel />
    </>
  );
}
