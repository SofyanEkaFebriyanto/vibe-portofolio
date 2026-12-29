import Link from 'next/link';
import Image from 'next/image';
import { canonicalFor } from '@/lib/seo';
import { projects } from '@/data/projects';
import { nowContent } from '@/content/now';
import { getLatestNote } from '@/lib/notes';
import { formatDate } from '@/lib/format';
import { Hero } from '@/components/Hero';
import { SystemSceneLazy } from '@/components/SystemSceneLazy';
import { Reveal } from '@/components/Reveal';
import { ValuesList } from '@/components/ValuesList';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/icons';

export const metadata = {
  alternates: canonicalFor('/'),
  description:
    'Sofyan Eka Febriyanto, software developer (Laravel, Flutter, Go). Backend APIs, mobile apps, and self-hosted systems.'
};

export default async function HomePage() {
  const featuredProject = projects.find((project) => project.featured) ?? projects[0];
  const latestNote = await getLatestNote();
  const nowPreview = nowContent.focusedOn[0];

  return (
    <div className="space-y-24 pb-24">
      <Hero />

      <section className="container-page" aria-label="Interactive system diagram">
        <Reveal>
          <SystemSceneLazy />
        </Reveal>
      </section>

      <section className="container-page space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-heading text-3xl tracking-tight md:text-4xl">
            What I care about
          </h2>
          <Link href="/about" className="link-arrow">
            About the system
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <ValuesList />
      </section>

      <section className="container-page space-y-10">
        <h2 className="font-heading text-3xl tracking-tight md:text-4xl">Highlights</h2>

        <Reveal>
          <article className="grid gap-8 rounded-panel border border-border bg-card p-6 md:grid-cols-2 md:p-10">
            <div className="space-y-5">
              <h3 className="font-heading text-3xl tracking-tight md:text-4xl">
                {featuredProject.title}
              </h3>
              <p className="max-w-[55ch] leading-relaxed text-muted">
                {featuredProject.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {featuredProject.stack.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                <Link href="/projects#featured-case-study" className="link-arrow">
                  Read the case study
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                {featuredProject.links.map((link) =>
                  link.href ? (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="link-arrow"
                      style={{ color: 'hsl(var(--info))' }}
                    >
                      {link.label}
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </Link>
                  ) : null
                )}
              </div>
            </div>
            <div className="overflow-hidden rounded-panel border border-border bg-bg">
              <Image
                src={featuredProject.image}
                alt={`${featuredProject.title} illustration`}
                width={1200}
                height={800}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-full min-h-56 w-full object-cover"
              />
            </div>
          </article>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <Reveal delay={0.05}>
            <article className="space-y-3 border-t border-border pt-6">
              <h3 className="font-heading text-2xl tracking-tight">
                <Link href="/notes" className="transition-colors duration-fast ease-expo hover:text-accent">
                  {latestNote ? latestNote.title : 'No notes yet'}
                </Link>
              </h3>
              {latestNote ? (
                <>
                  <p className="font-mono text-xs text-muted">
                    <time dateTime={latestNote.date}>{formatDate(latestNote.date)}</time>
                    {' · Latest note'}
                  </p>
                  <p className="leading-relaxed text-muted">{latestNote.excerpt}</p>
                </>
              ) : (
                <p className="leading-relaxed text-muted">New notes are coming soon.</p>
              )}
              <Link href="/notes" className="link-arrow">
                Read notes
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="space-y-3 border-t border-border pt-6">
              <h3 className="font-heading text-2xl tracking-tight">
                <Link href="/now" className="transition-colors duration-fast ease-expo hover:text-accent">
                  Current focus
                </Link>
              </h3>
              <p className="font-mono text-xs text-muted">
                <time dateTime={nowContent.lastUpdated}>
                  Updated {formatDate(nowContent.lastUpdated)}
                </time>
              </p>
              <p className="leading-relaxed text-muted">{nowPreview}</p>
              <Link href="/now" className="link-arrow">
                Open the Now page
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="container-page">
        <Reveal>
          <div className="panel-inverted flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-4">
              <h2 className="font-heading text-3xl tracking-tight md:text-4xl">
                Need something built?
              </h2>
              <p className="leading-relaxed text-bg/80">
                Backends, mobile apps, web apps, AI features, deployments.
                I build it, ship it, and keep it running.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Start a project
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
