import Link from 'next/link';
import { Logo } from './Header';
import { nav, site, telHref, whatsappHref } from '@/config/site';
import { serviceAreas } from '@/content/services';

/** Short labels for the family guides in content/general.ts (resources), linked from every page. */
const familyGuides = [
  { slug: 'signs-someone-needs-help', label: 'Signs a loved one may need help' },
  { slug: 'how-to-talk-to-a-loved-one', label: 'Talking to someone you love' },
  { slug: 'looking-after-yourself-as-a-family-member', label: 'Looking after yourself' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <Link href="/" className="site-footer__logo" aria-label={`${site.name} home`}>
            <Logo inverted />
          </Link>
          <p className="site-footer__tagline">{site.tagline}</p>
          <p>
            A place to begin again. We offer compassionate, person-centred support for people affected by addiction, and for the
            families who love them.
          </p>
          <p className="site-footer__odia">
            <span className="odia" lang="or">{site.centreNameOdia}</span>
            <span>{site.descriptor}</span>
          </p>
        </div>

        <nav aria-label="Footer" className="site-footer__col site-footer__col--explore">
          <h2>Explore</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link href="/recovery-stories">Recovery Stories</Link></li>
          </ul>
          <h2 className="site-footer__subhead">Family guides</h2>
          <ul>
            {familyGuides.map((g) => (
              <li key={g.slug}><Link href={`/resources/${g.slug}`}>{g.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Programs and services" className="site-footer__col site-footer__col--services">
          <h2>Programs &amp; services</h2>
          <ul>
            {serviceAreas.map((s) => (
              <li key={s.slug}><Link href={s.href}><span aria-hidden="true">{s.n}</span>{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
          <h2>Contact</h2>
          <p className="site-footer__kicker">Call for support</p>
          <a href={telHref} className="site-footer__phone">{site.contact.phoneDisplay}</a>
          <ul className="site-footer__quick">
            <li><a href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><Link href="/contact#get-help">Request a callback</Link></li>
            {site.contact.email && <li><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>}
          </ul>
          <p className="site-footer__kicker">Visit</p>
          <address>
            {site.centreName}<br />
            {site.address.lines.join(', ')}<br />
            {[site.address.locality, site.address.region, site.address.postalCode].filter(Boolean).join(', ')}, {site.address.country}
          </address>
          <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="site-footer__map">Find us on the map</a>
          {site.social.length > 0 && (
            <ul className="site-footer__social">
              {site.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="wrap">
        <div className="site-footer__emergency" role="note">
          <strong><span className="site-footer__emergency-mark" aria-hidden="true">!</span>Medical emergency?</strong>
          <p>
            If someone has overdosed, is having seizures or severe withdrawal, or is in danger of harming themselves, call{' '}
            <a href="tel:112">{site.emergency.number}</a> or go to the nearest hospital now. This website is not an emergency service.
          </p>
        </div>
      </div>

      <div className="wrap site-footer__legal">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>Information on this site is educational and does not replace professional medical advice.</p>
        <ul>
          <li><Link href="/privacy">Privacy Policy</Link></li>
          <li><Link href="/terms">Terms &amp; Conditions</Link></li>
        </ul>
      </div>
    </footer>
  );
}
