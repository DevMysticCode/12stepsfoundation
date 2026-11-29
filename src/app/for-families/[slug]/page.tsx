import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs, ClosingCta, EmergencyNotice, Eyebrow } from '@/components/ui';
import { guides } from '@/content/general';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));
const get = (slug: string) => guides.find((g) => g.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = get((await params).slug);
  if (!g) return {};
  return pageMeta({ title: g.title, description: g.excerpt, path: `/for-families/${g.slug}` });
}

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const g = get((await params).slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 3);
  return (
    <>
      <Breadcrumbs trail={[{ name: 'For Families', path: '/for-families' }, { name: g.title, path: `/for-families/${g.slug}` }]} />
      <section className="page-hero page-hero--sage">
        <div className="wrap wrap--narrow">
          <Eyebrow>{g.kicker} · {g.minutes} min read</Eyebrow>
          <h1 className="display display--page">{g.title}</h1>
        </div>
      </section>
      <article className="section">
        <div className="wrap wrap--narrow article">
          {g.body.map((p) => <p key={p}>{p}</p>)}
          <EmergencyNotice />
          <p className="article__note">General educational information, not medical advice. Clinical review by the centre’s qualified professionals is pending.</p>
        </div>
      </article>
      <section className="related section">
        <div className="wrap">
          <h2 className="h3">More guides for families</h2>
          <div className="related__list">
            {others.map((o) => <Link key={o.slug} href={`/for-families/${o.slug}`}><span>{o.title}</span><span aria-hidden="true">→</span></Link>)}
          </div>
          <Link href="/for-families" className="link-arrow related__back">Back to For Families</Link>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
