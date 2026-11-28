'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site, telHref } from '@/config/site';

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`logo${inverted ? ' logo--inv' : ''}`}>
      <Image src="/images/emblem.png" alt="" width={44} height={44} className="logo__mark" loading="eager" />
      <span className="logo__text">
        <span className="logo__name">12Steps<em>Foundation</em></span>
        <span className="logo__sub">{site.centreName} · Nayagarh</span>
      </span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // The page a click is taking us to, set the moment the link is pressed and cleared once it has arrived.
  // Drives the instant nav highlight and the progress bar, so a click never feels ignored.
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const pendingRef = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setPendingPath(null);
    pendingRef.current = null;
  }, [pathname]);

  // Safety net: never leave the progress bar running if a navigation is abandoned.
  useEffect(() => {
    if (!pendingPath) return;
    const t = window.setTimeout(() => {
      pendingRef.current = null;
      setPendingPath(null);
    }, 10000);
    return () => window.clearTimeout(t);
  }, [pendingPath]);

  // Warm every main page in the background once the current one has settled. <Link> only prefetches links that are
  // visible, and on phones the nav is hidden inside the closed menu, so without this the first tap waits on the network.
  useEffect(() => {
    const warm = () => {
      for (const n of nav) router.prefetch(n.href);
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warm, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = window.setTimeout(warm, 1200);
    return () => window.clearTimeout(t);
  }, [router]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Every same-site link click, in the capture phase so it runs before Next's <Link> handler:
  // - a link to the page you are already on (logo, "Home") scrolls smoothly back to the top instead of doing nothing;
  // - a link to another page closes the menu at once and shows progress; a repeat click on the page that is
  //   already loading is ignored rather than restarting the navigation.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== '_self')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname !== location.pathname) {
        if (a.hasAttribute('download')) return;
        setOpen(false);
        if (pendingRef.current === url.pathname) {
          e.preventDefault();
          return;
        }
        pendingRef.current = url.pathname;
        setPendingPath(url.pathname);
        return;
      }
      if (url.search !== location.search || url.hash) return;
      e.preventDefault();
      setOpen(false);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  const current = pendingPath ?? pathname;
  const isActive = (href: string) => (href === '/' ? current === '/' : current.startsWith(href));

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      {pendingPath && <span className="route-progress" aria-hidden="true" />}
      <div className="site-header__bar wrap">
        <Link href="/" aria-label={`${site.name} home`} className="site-header__logo">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="site-nav">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link href="/contact#get-help" className="btn btn--accent btn--sm site-header__cta">
            Get Help Now
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className="mobile-nav" hidden={!open}>
        <nav aria-label="Mobile" className="mobile-nav__links wrap">
          {nav.map((n, i) => (
            <Link key={n.href} href={n.href} style={{ ['--i' as string]: i }} aria-current={isActive(n.href) ? 'page' : undefined}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-nav__foot wrap">
          <a href={telHref} className="btn btn--accent">Call {site.contact.phoneDisplay}</a>
          <Link href="/contact#get-help" className="btn btn--ghost-light">Request a callback</Link>
          <p>In an emergency, call <strong>{site.emergency.number}</strong>.</p>
        </div>
      </div>
    </header>
  );
}
