import { site, telHref, whatsappHref } from '@/config/site';

/**
 * Floating contact buttons on every screen size: call on the left, WhatsApp on the right.
 * Quiet by design: one translucent forest tone, fine-line ivory icons, and on desktop a label that slides out on hover.
 */
export default function StickyContact() {
  return (
    <div className="quick-contact" role="region" aria-label="Quick contact">
      <a href={telHref} className="quick-contact__btn" aria-label={`Call ${site.contact.phoneDisplay}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21.5 16.6v2.9a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7 18.8 18.8 0 0 1-2.9-8.2A1.9 1.9 0 0 1 4.5 2.5h2.9a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L8.3 10a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 1.8Z" />
        </svg>
        <span className="quick-contact__label" aria-hidden="true">Call {site.contact.phoneDisplay}</span>
      </a>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="quick-contact__btn quick-contact__btn--end"
        aria-label="Message us on WhatsApp (opens WhatsApp)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.7-1.2A9 9 0 1 0 12 3Z"
          />
          <path
            fill="currentColor"
            d="M9.3 8c.2-.1.5 0 .6.2l.7 1.6c.1.2 0 .5-.1.7l-.5.6a5.8 5.8 0 0 0 2.7 2.7l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.2.1.3.4.2.6l-.2.8c-.2.5-.6.8-1.1.8-3-.3-5.8-3.1-6.1-6.1 0-.5.3-.9.8-1.1l.1-.1.6-.2Z"
          />
        </svg>
        <span className="quick-contact__label" aria-hidden="true">WhatsApp us</span>
      </a>
    </div>
  );
}
