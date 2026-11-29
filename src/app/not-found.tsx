import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="wrap wrap--narrow">
        <p className="eyebrow">Page not found</p>
        <h1 className="display">This page doesn’t exist, <em>or it has moved.</em></h1>
        <p className="lede">Try the homepage, or get in touch and we will help you find what you need.</p>
        <div className="actions">
          <Link href="/" className="btn btn--primary">Go to the homepage</Link>
          <Link href="/contact" className="btn btn--ghost btn--noarrow">Contact the centre</Link>
        </div>
      </div>
    </section>
  );
}
